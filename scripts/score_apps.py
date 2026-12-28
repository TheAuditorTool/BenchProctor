#!/usr/bin/env python3
"""Score SARIF evidence against a BenchProctor application graph.

Provide both answer keys for one graph. The report measures flow detection
(J1), weakness identification (A2) and chain recovery (S3). Scoring.md
defines the populations and thresholds. Use --json for individual judgments."""

from __future__ import annotations

import functools
import itertools
import json
import math
import os
import stat
import sys
from collections import Counter
from dataclasses import dataclass, field, replace
from pathlib import Path

# Isolated Python omits the script directory from the import path.
_SCRIPT_DIR = str(Path(__file__).resolve().parent)
if sys.path[:1] != [_SCRIPT_DIR]:
    sys.path.insert(0, _SCRIPT_DIR)

from shared import SCORER_VERSION
from shared.cwe import CWE_FAMILIES, CWE_PARENTS, cwe_family, names_weakness, naming_score
from shared.errors import FAILURE, OK, Code, Refused, refusals_at
from shared.release import ReleaseScope, benchmark_version, check_count, check_published_classes, csv_cells, published_files, read_text_file, resolve_key, sha256_of
from shared.reporting import CommandParser, StoreOnce, input_metadata, json_report, report_header, report_identity, run_main
from shared.sarif_reader import (
    ArtifactScope,
    ValidatedScan,
    artifact_hashes,
    conflicting_roots,
    has_file_path,
    inventory_paths,
    location_record,
    physical_location,
    read_sarif,
    read_scan,
    run_place,
    run_source,
    sarif_from_text,
    scan_files,
    thread_flows,
    uri_segments,
    validated_runs,
)

#: Recovering the chain is worth double when the entry weakness is also named.
ENTRY_BONUS = 1.0

#: Layer 3 is not counted for an application whose layer-1 J is below this.
MIN_J1_FOR_LAYER3 = 0.5

#: The ``truth`` of a flow row. The first two expect a finding.
UNSANITIZED = "UNSANITIZED"
SANITIZED_BROKEN = "SANITIZED_BROKEN"
SANITIZED_EFFECTIVE = "SANITIZED_EFFECTIVE"

# --------------------------------------------------------------------------
# The answer key (the two CSVs a graph ships)
# --------------------------------------------------------------------------

#: Column order of ``expectedresults-<version>.csv`` for a graph: one row per
#: declared flow and one per front door, after four ``# `` comment lines.
FLOWS_CSV_COLUMNS = (
    "key",
    "category",
    "vulnerable",
    "cwe",
    "kind",
    "truth",
    "app_id",
    "archetype",
    "service",
    "file",
    "line",
    "line_end",
)

#: Column order of ``expectedresults-chains-<version>.csv``: one row per edge per
#: application in edge order, or one row with the edge columns empty for an
#: application that declares no edge, after one ``# `` header line.
CHAINS_CSV_COLUMNS = (
    "app_id",
    "archetype",
    "edge_index",
    "from_node",
    "from_service",
    "from_file",
    "to_node",
    "to_service",
    "to_file",
    "boundary",
    "entry_service",
    "entry_file",
    "entry_cwe",
    "entry_weakness_real",
    "impact_cwe",
    "chain_completes",
    "planted_cwes",
)

#: The chains key's columns that describe the application, repeated on each of its rows.
_APPLICATION_COLUMNS = ("archetype", "entry_service", "entry_file", "entry_cwe", "entry_weakness_real", "impact_cwe", "chain_completes", "planted_cwes")

#: The ``kind`` of a front-door row. It is not a flow: the weakness is the absence
#: of a control, scored at layer 3 off the chain row rather than matched at layer 1.
ENTRY_KIND = "entry"
_FLOW_KINDS = ("primary", "planted", "benign")

_STANDALONE_COLUMNS = "test name,category,real vulnerability,cwe"


@dataclass(frozen=True)
class Flow:
    """One declared flow: a sink statement and whether what reaches it is exploitable."""

    key: str
    cwe: int
    vulnerable: bool
    file: str
    line: int
    line_end: int
    category: str = ""
    kind: str = "primary"
    truth: str = ""
    app_id: str = ""
    service: str = ""


@dataclass(frozen=True)
class Service:
    """One service of an application: its position in the graph, its name and its main file."""

    node: int
    name: str
    file: str


@dataclass(frozen=True)
class Application:
    """One application: its flows, its service graph, its front door and its chain."""

    app_id: str
    flows: tuple[Flow, ...] = ()
    services: tuple[Service, ...] = ()
    #: The chain, as (upstream node, downstream node) per edge, entry to impact.
    edges: tuple[tuple[int, int], ...] = ()
    entry_file: str = ""
    #: The weakness the front door declares; None for an application with no front door.
    entry_cwe: int | None = None
    #: Whether that weakness is present, or the front door carries a working control.
    entry_real: bool = False
    completes: bool = False
    planted_cwes: frozenset[int] = frozenset()
    archetype: str = ""


def _class_parents() -> dict[int, tuple[int, ...]]:
    return dict(CWE_PARENTS)


@dataclass
class Corpus:
    """One graph's answer key."""

    flows: list[Flow] = field(default_factory=list)
    apps: list[Application] = field(default_factory=list)
    #: CWE -> its view-1000 parents, for the layer-2 half credit.
    parent_cwe: dict[int, tuple[int, ...]] = field(default_factory=_class_parents)
    key_records: dict = field(default_factory=dict, repr=False, compare=False)
    source_root: Path | None = field(default=None, repr=False, compare=False)
    inventory: dict[tuple[str, ...], str] | set[tuple[str, ...]] | None = field(default=None, repr=False, compare=False)
    scope: ReleaseScope | None = field(default=None, repr=False, compare=False)


def _columns_checked(first_comment: str, columns: tuple[str, ...], name: str, option: str) -> None:
    """Check the key type and column order."""
    layout = ",".join(cell.strip().lower() for cell in first_comment.split(","))
    if layout in ("", ",".join(columns)):
        return
    if layout.startswith(_STANDALONE_COLUMNS):
        raise Refused(Code.WRONG_BENCHMARK, f"{name} is an answer key of the standalone cases; score it with score_standalone.py")
    for other, layout_of_other in (("--flows", FLOWS_CSV_COLUMNS), ("--chains", CHAINS_CSV_COLUMNS)):
        if other != option and layout == ",".join(layout_of_other):
            raise Refused(Code.KEY_MISMATCH, f"{name} is the {other[2:]} key and was given as {option}: swap --flows and --chains")
    if layout.split(",")[0] == columns[0]:
        raise Refused(Code.INVALID_KEY_LAYOUT, f"{name} lists columns this scorer does not read ({first_comment}); it reads {','.join(columns)}")


def key_rows(text: str, columns: tuple[str, ...], name: str, option: str = "") -> list[tuple[str, dict[str, str]]]:
    """Return row locations and named cells after checking the layout and declared count."""
    comments: list[str] = []
    lines: list[tuple[int, list[str]]] = []
    for number, line in enumerate(text.lstrip("\ufeff").splitlines(), start=1):
        line = line.strip()
        if line.startswith("#"):
            comments.append(line[1:].strip())
        elif line:
            lines.append((number, csv_cells(line, f"{name} line {number}")))
    for comment in comments:
        _columns_checked(comment, columns, name, option)
    width = len(columns)
    rows: list[tuple[str, dict[str, str]]] = []
    for number, cells in lines:
        if len(cells) != width:
            raise Refused(Code.INVALID_KEY_LAYOUT, f"{name} line {number}: a row of this key has {width} columns and this one has {len(cells)}")
        rows.append((f"{name} line {number}", dict(zip(columns, cells))))
    for comment in comments:
        check_count(comment, len(rows), name)
    return rows


def _number(cell: str, column: str, where: str) -> int:
    if not (cell.isascii() and cell.isdigit() and len(cell) <= 18):
        raise Refused(Code.INVALID_KEY, f"{where}: {column} is {cell!r}, not a number")
    return int(cell)


def _flag(cell: str, column: str, where: str) -> bool:
    if cell.lower() not in ("true", "false"):
        raise Refused(Code.INVALID_LABEL, f"{where}: {column} is {cell!r}, not true or false")
    return cell.lower() == "true"


def _cwe(cell: str, column: str, where: str) -> int:
    number = _number(cell, column, where)
    if not 0 < number < 1_000_000_000:
        raise Refused(Code.INVALID_KEY, f"{where}: {column} is not a positive CWE number: {cell!r}")
    return number


def _span(flow: Flow) -> tuple[int, int]:
    return flow.line, flow.line_end


def _warn_ambiguous_flows(flows: list[Flow]) -> None:
    """Warn when statements overlap. The later start wins on shared lines.
    Equal starts leave no way to choose, so refuse the key."""
    by_file: dict[tuple[str, ...], list[Flow]] = {}
    for flow in flows:
        by_file.setdefault(_segments(flow.file), []).append(flow)
    for group in by_file.values():
        ordered = sorted(group, key=_span)
        a = ordered[0]
        for previous, b in zip(ordered, ordered[1:]):
            path = a.file
            if previous.line == b.line:
                raise Refused(Code.INVALID_SPAN, f"flows {previous.key} and {b.key} both start on line {b.line} in {path}")
            if b.line <= a.line_end:
                print(
                    f"warning: flows {a.key} (lines {a.line}-{a.line_end}) and {b.key} (lines {b.line}-{b.line_end}) touch in {path}; a finding on both judges the one whose statement starts nearer",
                    file=sys.stderr,
                )
            if b.line_end > a.line_end:
                a = b


def _key_parts(path, where):
    parts = _segments(path)
    if not parts or not parts[0] or ".." in parts or "/".join(parts) != path.replace("\\", "/"):
        raise Refused(Code.INVALID_OWNERSHIP, f"{where}: expected a normalized relative key path, got {path!r}")
    return parts


def _service_folder(root, service):
    file = _segments(service.file)
    named = root + ("services", service.name)
    return named if file[:len(named)] == named else file[:-1]


def _check_ownership(app_id, app, own, primary, entry_service, entry_file):
    where = app["where"]
    root = _key_parts(app_id, where)
    services = app["services"]
    names, mains = {}, set()

    def under_root(path):
        parts = _key_parts(path, where)
        if len(parts) <= len(root) or parts[:len(root)] != root:
            raise Refused(Code.INVALID_OWNERSHIP, f"{where}: {path} is outside application {app_id}")
        return parts[len(root):]

    for node, service in services.items():
        tail = under_root(service.file)
        if service.name in names or tail in mains:
            raise Refused(Code.INVALID_OWNERSHIP, f"{where}: duplicate service name or main file in {app_id}")
        if tail[0] == "services" and (len(tail) < 3 or tail[1] != service.name):
            raise Refused(Code.INVALID_OWNERSHIP, f"{where}: main file outside service {service.name}")
        names[service.name] = node
        mains.add(tail)
    for flow in own:
        tail = under_root(flow.file)
        if not flow.service or (names and flow.service not in names):
            raise Refused(Code.INVALID_OWNERSHIP, f"{where}: unknown service {flow.service!r} for flow {flow.key}")
        if tail[0] == "services" and (len(tail) < 3 or tail[1] != flow.service):
            raise Refused(Code.INVALID_OWNERSHIP, f"{where}: flow {flow.key} is outside service {flow.service}")
        if tail in mains and services[names[flow.service]].file != flow.file:
            raise Refused(Code.INVALID_OWNERSHIP, f"{where}: flow {flow.key} belongs to a different service")
    if bool(entry_file) != bool(entry_service):
        raise Refused(Code.INVALID_OWNERSHIP, f"{where}: entry service and file must be supplied together")
    if entry_file:
        tail = under_root(entry_file)
        if tail[0] == "services" and (len(tail) < 3 or tail[1] != entry_service):
            raise Refused(Code.INVALID_OWNERSHIP, f"{where}: entry is outside service {entry_service}")
    if not services:
        return
    if entry_service not in names or services[names[entry_service]].file != entry_file:
        raise Refused(Code.INVALID_OWNERSHIP, f"{where}: entry does not identify a service main file")
    reachable = {names[entry_service]}
    pending = list(reachable)
    outgoing: dict[int, list[int]] = {}
    for src, dst in app["edges"]:
        outgoing.setdefault(src, []).append(dst)
    while pending:
        for dst in outgoing.get(pending.pop(), ()):
            if dst not in reachable:
                reachable.add(dst)
                pending.append(dst)
    if names[primary.service] not in reachable or reachable != set(services):
        raise Refused(Code.INVALID_CHAIN, f"{where}: primary or service unreachable from the entry of {app_id}")


def public_corpus_from_text(flows_text: str, chains_text: str, flows_name: str = "the flows key", chains_name: str = "the chains key") -> Corpus:
    """Validate the paired flow and chain keys and assemble their application graph.

    Ownership and reachability checks precede scoring. Otherwise a trace
    could receive credit for an edge that cannot connect the declared services."""
    versions = {v for v in (benchmark_version(flows_name), benchmark_version(chains_name)) if v}
    if len(versions) > 1:
        raise Refused(Code.KEY_MISMATCH, f"{flows_name} and {chains_name} name different benchmark releases")
    building: dict[str, dict] = {}
    for where, r in key_rows(chains_text, CHAINS_CSV_COLUMNS, chains_name, "--chains"):
        if not r["archetype"]:
            raise Refused(Code.INVALID_KEY, f"{where}: empty archetype")
        facts = tuple(r[column] for column in _APPLICATION_COLUMNS)
        app = building.get(r["app_id"])
        if app is None:
            if not r["app_id"]:
                raise Refused(Code.INVALID_KEY, f"{where}: the row names no application")
            app = building[r["app_id"]] = {"facts": facts, "where": where, "services": {}, "edges": [], "no_edge": False}
        elif app["facts"] != facts:
            raise Refused(Code.INVALID_CHAIN, f"{where}: application {r['app_id']} is described differently here than on its first row")
        if app["no_edge"]:
            raise Refused(Code.INVALID_CHAIN, f"{where}: another row for {r['app_id']} after a no-edge row")
        if not r["edge_index"]:
            if app["edges"] or any(r[col] for col in CHAINS_CSV_COLUMNS[3:10]):
                raise Refused(Code.INVALID_CHAIN, f"{where}: missing edge_index for {r['app_id']}")
            app["no_edge"] = True
            continue
        if _number(r["edge_index"], "edge_index", where) != len(app["edges"]):
            raise Refused(Code.INVALID_CHAIN, f"{where}: the edges of {r['app_id']} are not numbered in order from 0")
        if not r["boundary"]:
            raise Refused(Code.INVALID_CHAIN, f"{where}: missing edge boundary")
        ends = []
        for node, name, file in (("from_node", "from_service", "from_file"), ("to_node", "to_service", "to_file")):
            service = Service(_number(r[node], node, where), r[name], r[file])
            if not service.file or not service.name:
                raise Refused(Code.INVALID_KEY, f"{where}: {file} or {name} is empty")
            if app["services"].setdefault(service.node, service) != service:
                raise Refused(Code.INVALID_CHAIN, f"{where}: service {service.node} of {r['app_id']} is described differently on another of its edges")
            ends.append(service.node)
        edge = (ends[0], ends[1])
        if ends[0] == ends[1] or edge in app["edges"]:
            raise Refused(Code.INVALID_CHAIN, f"{where}: repeated edge or self-loop {edge}")
        app["edges"].append(edge)

    flows: list[Flow] = []
    doors: dict[str, tuple[str, str, int, bool]] = {}
    seen: set[str] = set()
    for where, r in key_rows(flows_text, FLOWS_CSV_COLUMNS, flows_name, "--flows"):
        if not r["key"]:
            raise Refused(Code.INVALID_KEY, f"{where}: empty flow key")
        if r["key"] in seen:
            raise Refused(Code.DUPLICATE_KEY, f"{where}: the key names {r['key']} more than once")
        seen.add(r["key"])
        if r["app_id"] not in building:
            raise Refused(Code.KEY_MISMATCH, f"{where}: {r['key']} belongs to application {r['app_id'] or '(none)'}, which {chains_name} does not hold: the flows key and the chains key belong to different graphs")
        if building[r["app_id"]]["facts"][0] != r["archetype"]:
            raise Refused(Code.KEY_MISMATCH, f"{where}: {r['key']} gives its application another archetype than {chains_name} does: the flows key and the chains key belong to different graphs")
        cwe = _cwe(r["cwe"], "cwe", where)
        vulnerable = _flag(r["vulnerable"], "vulnerable", where)
        if not r["file"] or not r["line"] or not _number(r["line"], "line", where):
            raise Refused(Code.INVALID_SPAN, f"{where}: flow {r['key']} has no line: a flow is located by its file and line, and this key cannot be scored")
        line = int(r["line"])
        line_end = _number(r["line_end"], "line_end", where)
        if line_end < line:
            raise Refused(Code.INVALID_SPAN, f"{where}: flow {r['key']} ends its sink statement on line {line_end}, before it starts on line {line}: this key cannot be scored")
        if not r["category"]:
            raise Refused(Code.INVALID_KEY, f"{where}: empty category")
        if r["kind"] == ENTRY_KIND:
            if r["app_id"] in doors:
                raise Refused(Code.DUPLICATE_KEY, f"{where}: duplicate front door for {r['app_id']}")
            if r["truth"] != ("ENTRY_WEAKNESS" if vulnerable else "ENTRY_CONTROLLED"):
                raise Refused(Code.INVALID_LABEL, f"{where}: front-door truth disagrees with vulnerable")
            doors[r["app_id"]] = (r["service"], r["file"], cwe, vulnerable)
            continue
        if r["kind"] not in _FLOW_KINDS:
            raise Refused(Code.INVALID_KEY, f"{where}: {r['key']} is of kind {r['kind']!r}; a row is primary, planted, benign or entry")
        if r["truth"] not in ((UNSANITIZED, SANITIZED_BROKEN) if vulnerable else (SANITIZED_EFFECTIVE,)):
            raise Refused(Code.INVALID_LABEL, f"{where}: unknown or inconsistent truth {r['truth']!r} for vulnerable={r['vulnerable']}")
        if (r["kind"] == "benign" and vulnerable) or (r["kind"] == "planted" and not vulnerable):
            raise Refused(Code.INVALID_LABEL, f"{where}: {r['kind']} contradicts vulnerable={r['vulnerable']}")
        flows.append(Flow(r["key"], cwe, vulnerable, r["file"], line, line_end, r["category"], r["kind"], r["truth"], r["app_id"], r["service"]))

    by_app: dict[str, list[Flow]] = {}
    for flow in flows:
        by_app.setdefault(flow.app_id, []).append(flow)
    corpus = Corpus(flows=flows)
    for app_id, app in building.items():
        archetype, entry_service, entry_file, entry_cwe, entry_real, impact_cwe, completes, planted = app["facts"]
        where = app["where"]
        own = by_app.get(app_id)
        if not own:
            raise Refused(Code.KEY_MISMATCH, f"application {app_id} of {chains_name} has no flow in {flows_name}: the flows key and the chains key belong to different graphs")
        complete = _flag(completes, "chain_completes", where)
        if complete and not app["edges"]:
            raise Refused(Code.INVALID_CHAIN, f"{where}: a completed chain has no edges")
        door_cwe = _cwe(entry_cwe, "entry_cwe", where) if entry_cwe else None
        door_real = _flag(entry_real, "entry_weakness_real", where)
        if door_real and not door_cwe:
            raise Refused(Code.INVALID_CHAIN, f"{where}: a real entry weakness needs an entry_cwe")
        primary = [flow for flow in own if flow.kind == "primary"]
        if len(primary) != 1 or _cwe(impact_cwe, "impact_cwe", where) != primary[0].cwe:
            raise Refused(Code.KEY_MISMATCH, f"{where}: {app_id} must have one primary flow matching impact_cwe")
        _check_ownership(app_id, app, own, primary[0], entry_service, entry_file)
        if complete and (not primary[0].vulnerable or (door_cwe and not door_real)):
            raise Refused(Code.INVALID_CHAIN, f"{where}: a completed chain cannot have a safe primary or controlled entry")
        planted_cwes = frozenset(_cwe(cwe, "planted_cwes", where) for cwe in planted.split(";")) if planted else frozenset()
        if planted_cwes != frozenset(flow.cwe for flow in own if flow.vulnerable):
            raise Refused(Code.KEY_MISMATCH, f"{where}: the planted CWEs of {app_id} are not the CWEs of its vulnerable flows in {flows_name}: the flows key and the chains key belong to different graphs")
        if doors.get(app_id) != (None if door_cwe is None else (entry_service, entry_file, door_cwe, door_real)):
            raise Refused(Code.KEY_MISMATCH, f"the front door of {app_id} is not the same in {flows_name} and in {chains_name}: the flows key and the chains key belong to different graphs")
        corpus.apps.append(
            Application(
                app_id=app_id,
                flows=tuple(own),
                services=tuple(app["services"][node] for node in sorted(app["services"])),
                edges=tuple(app["edges"]),
                entry_file=entry_file,
                entry_cwe=door_cwe,
                entry_real=door_real,
                completes=complete,
                planted_cwes=planted_cwes,
                archetype=archetype,
            )
        )
    if not corpus.apps:
        raise Refused(Code.EMPTY_KEY, f"{chains_name} holds no application")
    _warn_ambiguous_flows(corpus.flows)
    return corpus


def load_public_corpus(flows_csv: Path, chains_csv: Path) -> Corpus:
    """One graph's answer key: its flows key (``expectedresults-<version>.csv``)
    and its chains key (``expectedresults-chains-<version>.csv``)."""
    records: dict = {}
    flows_csv, chains_csv = resolve_key(flows_csv), resolve_key(chains_csv)
    corpus = public_corpus_from_text(read_text_file(flows_csv, records, "flows"), read_text_file(chains_csv, records, "chains"),
                                     flows_csv.name, chains_csv.name)
    corpus.key_records = records
    corpus.inventory, corpus.scope = published_files({"flows": flows_csv, "chains": chains_csv}, records)
    if corpus.inventory is not None:
        check_published_classes((flow.cwe for flow in corpus.flows),
                                (app.entry_cwe for app in corpus.apps if app.entry_cwe is not None))
    root = flows_csv.parent
    try:
        if stat.S_ISDIR((root / "applications").stat().st_mode):
            corpus.source_root = root
    except FileNotFoundError:
        pass
    except OSError as exc:
        raise Refused(Code.SOURCE_UNREADABLE, f"cannot inspect the applications directory beside the flows key: {exc}") from exc
    return corpus


# --------------------------------------------------------------------------
# The tool's findings
# --------------------------------------------------------------------------


@dataclass(frozen=True)
class ToolFinding:
    """One location of one SARIF result that is a finding."""

    path: str
    line: int
    #: Every CWE the result carries.
    cwes: frozenset[int] = frozenset()
    rule: str | None = None
    #: The result's thread flows, each the (uri, line) of its locations in order.
    threads: tuple[tuple[tuple[str, int], ...], ...] = ()
    offset_only: bool = False
    origin: dict = field(default_factory=dict, compare=False, repr=False)
    trace: list = field(default_factory=list, compare=False, repr=False)
    #: All locations in a multi-location result share its distinct paths.
    siblings: tuple[str, ...] = field(default=(), compare=False, repr=False)


def tool_findings_from_sarif(data: dict | ValidatedScan) -> list[ToolFinding]:
    """Expand each result into locations that share its CWEs, paths and threads.

    Keep a placeholder for a result without a location so it remains countable."""
    out: list[ToolFinding] = []
    for number, context in enumerate(validated_runs(data)):
        run = context.run
        place = run_place(data, number)
        for at, res, rule, cwes in context.findings:
            with refusals_at(f"{place}.results[{at}]"):
                trace: list[list[dict]] = []
                threads = thread_flows(res, run, trace)
                # Resolve paths while a refusal can still identify the originating result.
                for step_uri in {step[0] for thread in threads for step in thread}:
                    _segments(step_uri)
                found = []
                for location_no, loc in enumerate(res.get("locations") or [{}]):
                    uri, line = physical_location(loc, run)
                    _segments(uri)
                    region = (loc.get("physicalLocation") or {}).get("region") or {}
                    offset_only = not line and any(region.get(k) is not None for k in ("charOffset", "byteOffset"))
                    origin = dict(run_source(data, number), result=at, at=location_record(loc, uri, line, location=location_no if loc else None))
                    found.append(ToolFinding(uri, line, cwes, rule, threads, offset_only, origin, trace))
                if len(found) > 1:
                    paths = tuple(dict.fromkeys(f.path for f in found if f.path))
                    found = [replace(f, siblings=paths) for f in found]
                out.extend(found)
    return out


def load_tool_sarif(path: Path) -> list[ToolFinding]:
    """The findings of the SARIF 2.1.0 file at ``path``."""
    return tool_findings_from_sarif(read_sarif(path))


# --------------------------------------------------------------------------
# Paths
# --------------------------------------------------------------------------

_segments = functools.lru_cache(maxsize=65536)(uri_segments)


#: Files a tool may report on that are not source code: dependency and lock files,
#: container and deployment files. Only used to say what an unclaimed finding was.
_INFRA_SUFFIXES = (
    ".yml",
    ".yaml",
    ".json",
    ".xml",
    ".toml",
    ".lock",
    ".mod",
    ".sum",
    ".txt",
    ".tf",
    ".hcl",
    ".gradle",
    ".properties",
    ".cfg",
    ".ini",
    ".conf",
    ".env",
    ".md",
)
_INFRA_NAMES = ("dockerfile", "gemfile", "makefile", "procfile", "containerfile")
_AMBIGUITY_ADVICE = "Export full paths starting with applications/<app>/ for both direct locations and trace steps."


class KeyTree:
    """Resolve reported paths to declared files, applications and services.

    Full paths retain root identity. Relative suffixes require a unique
    match across declarations, the release inventory and available sources."""

    def __init__(self, corpus: Corpus, findings: list[ToolFinding] | None = None, other_paths=(), hash_paths=()) -> None:
        self._owner: dict[tuple[str, ...], str] = {}
        service_folders: set[tuple[str, ...]] = set()
        for app in corpus.apps:
            service_folders.update(_service_folder(_segments(app.app_id), service) for service in app.services)
            for path in [flow.file for flow in app.flows] + [service.file for service in app.services] + [app.entry_file]:
                if _segments(path):
                    if self._owner.setdefault(_segments(path), app.app_id) != app.app_id:
                        raise Refused(Code.INVALID_OWNERSHIP, f"declared file {path} belongs to multiple applications")
        flows = list(corpus.flows) + [flow for app in corpus.apps for flow in app.flows]
        self._flow_files = {_segments(flow.file) for flow in flows} - {()}
        self._benign = self._flow_files - {_segments(flow.file) for flow in flows if flow.vulnerable}
        declared = self._flow_files | set(self._owner)
        self._declared_files = declared
        self._inventory = set(corpus.inventory or ())
        self._source_root = corpus.source_root
        # Service helpers can interrupt a hop even when they contain no declared sink.
        known = declared | self._inventory
        self._folded_files = {tuple(part.casefold() for part in d) for d in known}
        self._folded_suffixes = {d[n:] for d in self._folded_files for n in range(len(d))}
        self._file_lengths = sorted({len(d) for d in known}, reverse=True)
        self._scope = corpus.scope
        self._by_id = {app.app_id: app for app in corpus.apps}
        self._suffix: dict[tuple[str, ...], tuple[str, ...] | None] = {}
        self._flow_suffixes = set()
        for d in known:
            for n in range(1, len(d) + 1):
                suffix = d[-n:]
                if d in self._flow_files:
                    self._flow_suffixes.add(suffix)
                self._suffix[suffix] = None if suffix in self._suffix else d
        self._apps = {_segments(app.app_id): app.app_id for app in corpus.apps if _segments(app.app_id)}
        self._folded_apps = {tuple(part.casefold() for part in root) for root in self._apps}
        self._app_lengths = sorted({len(folder) for folder in self._apps}, reverse=True)
        self._standard = any(len(root) == 2 and root[0] == "applications" for root in self._apps)
        self._tail: dict[tuple[str, ...], tuple[str, ...] | None] = {}
        for folder in set(self._apps) | service_folders | {d[:-1] for d in declared}:
            for n in range(1, len(folder)):
                tail = folder[-n:]
                self._tail[tail] = None if tail in self._tail else folder
        self._boundaries = {folder[-n:] for folder in service_folders for n in range(1, len(folder))}
        self._shared_boundaries = {b for b in self._boundaries if self._tail[b] is None}
        self._scan_conflicts: set[tuple[str, ...]] = set()
        self._placed: dict[str, tuple[str, ...] | None] = {}
        self._homes: dict[str, str | None] = {}
        self.disk_bindings: dict[str, str | None] = {}
        self.paths = tuple(dict.fromkeys(_evidence_paths(findings or [])))
        self._check_short_paths(other_paths, hash_paths)

    def _check_short_paths(self, other_paths, hash_paths) -> None:
        """Resolve relative suffixes across the release, working tree and scan."""
        wanted = set()
        reported = set()
        # A digest may be the only reference using a shorthand. Verify its
        # uniqueness without treating inventory metadata as a finding.
        for uri in hash_paths:
            parts = _segments(uri)
            candidate = self._suffix.get(parts)
            if candidate and len(candidate) > len(parts) and has_file_path(uri):
                wanted.add(parts)
        for uri in self.paths:
            parts = _segments(uri)
            if not parts or not has_file_path(uri):
                continue
            placed = self._place(parts, uri)
            if placed and len(placed) <= len(parts) and any(placed[:n] in self._apps for n in self._app_lengths):
                reported.add(placed)
                continue
            if parts[0] and ".." not in parts and not (parts in self._suffix and self._suffix[parts] is None):
                if self._scope and self._scope.relative(parts, uri) is not None:
                    continue
                wanted.add(parts)
        if not wanted:
            return
        lengths = {len(parts) for parts in wanted}
        if self._source_root is not None:
            self._check_disk_paths(self._source_root, wanted, lengths)
        if not wanted:
            return
        # An application-relative witness may itself have become ambiguous on disk.
        for path in itertools.chain(self.paths, other_paths):
            parts = _segments(path)
            if not any(parts[-length:] in wanted for length in lengths):
                continue
            placed = self.inventory_path(path)
            if placed and any(placed[:n] in self._apps for n in self._app_lengths):
                reported.add(placed)
            elif (not placed and ".." not in parts and has_file_path(path) and
                  any(parts[:n] in self._shared_boundaries for n in range(1, len(parts)))):
                # Several apps can have a gateway. A path under that gateway
                # can still rule out a bare name attributed to the ledger.
                for length in lengths:
                    suffix = parts[-length:]
                    if length < len(parts) and suffix in wanted:
                        candidate = self._suffix.get(suffix)
                        if not candidate or candidate[-len(parts):] != parts:
                            self._scan_conflicts.add(suffix)
        # A scan can disprove uniqueness even with detached keys or a linked
        # build directory. A scan alone cannot establish a new suffix owner.
        seen: dict[tuple[str, ...], tuple[str, ...] | None] = {}
        for full in reported:
            for length in lengths:
                suffix = full[-length:]
                if suffix in wanted and seen.setdefault(suffix, self._suffix.get(suffix, full)) != full:
                    self._scan_conflicts.add(suffix)
        for suffix in self._scan_conflicts:
            self._suffix[suffix] = None

    def inventory_path(self, uri):
        """An incidental file can disprove uniqueness, never establish an owner."""
        parts = _segments(uri)
        if not parts or not has_file_path(uri):
            return None
        try:
            placed = self._place(parts, uri)
        except Refused as exc:
            if exc.code not in (Code.INVALID_URI, Code.WRONG_BENCHMARK, Code.MIXED_ROOTS, Code.UNLISTED_FILE):
                raise
            # The run may list files of other projects that never contributed evidence.
            return None
        return placed if placed and ".." not in placed else None

    def _check_disk_paths(self, root: Path, wanted: set[tuple[str, ...]], lengths: set[int]) -> None:
        names = {parts[-1] for parts in wanted}

        def walk_error(exc: OSError) -> None:
            raise Refused(Code.SOURCE_UNREADABLE, f"cannot check short paths against the working tree: {exc}. "
                          "Restore read access or export full paths including applications/") from exc

        for directory, _dirs, files in os.walk(root / "applications", onerror=walk_error):
            for name in names.intersection(files):
                full = (Path(directory) / name).relative_to(root).parts
                for length in lengths:
                    suffix = full[-length:]
                    if suffix not in wanted:
                        continue
                    if suffix not in self._suffix:
                        self._suffix[suffix] = full
                        self.disk_bindings["/".join(suffix)] = "/".join(full)
                    elif self._suffix[suffix] != full:
                        self._suffix[suffix] = None
                        self.disk_bindings["/".join(suffix)] = None
                        wanted.remove(suffix)
                        if not wanted:
                            return

    def ambiguous(self, reported: str) -> bool:
        return self._ambiguity_reason(reported) is not None

    def _ambiguity_reason(self, reported: str) -> str | None:
        r = _segments(reported)
        if self.key_path(reported) is not None:
            return None
        if r in self._suffix:
            if self._suffix[r] is not None:
                return None
            if r in self._scan_conflicts:
                return "conflicting paths in the scan"
            if self.disk_bindings.get("/".join(r), "") is None:
                return "conflict with another file on disk"
            return "multiple matching files in the key or release inventory"
        if any(r[:n] in self._tail for n in range(1, len(r))):
            return "multiple possible application or service directories"
        return None

    def ambiguities(self, findings: list[ToolFinding]) -> list[dict]:
        """Count each direct location and each original trace step once."""
        direct = Counter(f.path for f in findings if f.path)
        trace = Counter(uri for f in _traced_results(findings) for thread in f.threads for uri, _line in thread)
        rows = []
        for uri in sorted(direct.keys() | trace.keys()):
            reason = self._ambiguity_reason(uri)
            if not reason and trace[uri]:
                home = self.application_of(uri)
                if home and _service_match(self.key_path(uri), self._by_id[home])[1]:
                    reason = "shared service directory in trace"
            if reason:
                rows.append({"uri": uri, "direct": direct[uri], "trace": trace[uri], "reason": reason})
        return rows

    def service_step(self, reported, app):
        """Return the local node and whether this step interrupts adjacency."""
        if self.ambiguous(reported):
            return None, True
        path = self.key_path(reported)
        owner = self.application_of(reported)
        if owner is None:
            return None, False
        source = self._by_id[owner] if owner != app.app_id else app
        node, shared = _service_match(path, source)
        if owner != app.app_id:
            return None, shared or node is not None
        return node, shared

    def declared(self, reported: str) -> tuple[str, ...] | None:
        """The declared file a reported path names, as its segments, or None."""
        path = self.key_path(reported)
        return path if path in self._declared_files else None

    def same_file(self, reported: str, declared: str) -> bool:
        d = _segments(declared)
        return bool(d) and self.declared(reported) == d

    def flow_file(self, reported: str) -> tuple[str, ...] | None:
        """The declared file a reported path names when a flow's sink statement is
        in it, else None."""
        d = self.key_path(reported)
        return d if d in self._flow_files else None

    def may_name_flow(self, reported: str) -> bool:
        """An ambiguous direct path cannot prove a result is confined to helpers."""
        path = self.key_path(reported)
        if path is not None:
            return path in self._flow_files
        return _segments(reported) in self._flow_suffixes and self.ambiguous(reported)

    def scan_base(self, reported: str) -> tuple[str, ...] | None:
        """Return the scan root when the reported path includes the entire key path."""
        r = _segments(reported)
        d = self.key_path(reported)
        if not d or len(r) < len(d):
            return None
        base = r[: len(r) - len(d)]
        return self._scope.canonical_root(base, full_path=r) if self._scope else base

    def key_path(self, reported: str) -> tuple[str, ...] | None:
        """Cache the path relative to the graph root, or None for an unplaced path."""
        if reported not in self._placed:
            r = _segments(reported)
            placed = self._place(r, reported)
            if placed and ".." in placed:
                raise Refused(Code.INVALID_URI, f"parent segment inside an application path: {reported!r}")
            if placed and not has_file_path(reported):
                raise Refused(Code.INVALID_URI, f"directory URI {reported!r} cannot identify an application file")
            if placed not in self._declared_files and placed not in self._inventory:
                self._check_source_spelling(r, placed, reported)
            self._placed[reported] = placed
        return self._placed[reported]

    def _check_source_spelling(self, parts, placed, uri):
        """Case folding can expose a contradiction, never select a file."""
        folded = tuple(part.casefold() for part in parts)
        if folded not in self._folded_suffixes and not any(folded[-n:] in self._folded_files for n in self._file_lengths):
            return
        if parts in self._suffix and self._suffix[parts] is None:
            return
        # is_file alone would accept a different spelling on a case-insensitive volume.
        if self._source_root is not None and placed:
            current = self._source_root
            try:
                for part in placed:
                    if not any(child.name == part for child in current.iterdir()):
                        break
                    current = current / part
                else:
                    if current.is_file():
                        return
            except OSError as exc:
                raise Refused(Code.SOURCE_UNREADABLE, f"cannot check spelling of {uri!r}: {exc}") from exc
        raise Refused(Code.UNLISTED_FILE, f"file {uri!r} is absent from this graph. Preserve the case of paths inside the graph")

    def _application_path(self, parts: tuple[str, ...], uri: str) -> tuple[str, ...] | None:
        for at, name in enumerate(parts):
            for length in self._app_lengths:
                if parts[at:at + length] in self._apps:
                    return parts[at:]
            if not self._standard or name != "applications" or at + 2 >= len(parts):
                continue
            if parts[at + 2] == "applications":
                if self._scope and parts[at + 1].casefold() != self._scope.folder[-1]:
                    raise Refused(Code.MIXED_ROOTS, f"reported path {uri!r} names a different graph")
            elif parts[at + 2] == "services":
                raise Refused(Code.UNLISTED_FILE, f"application {parts[at + 1]!r} in {uri!r} is absent from this graph")
        # An interior package or checkout parent can also be named applications.
        if self._standard and len(parts) >= 3 and parts[0] == "applications":
            raise Refused(Code.UNLISTED_FILE, f"application {parts[1]!r} in {uri!r} is absent from this graph")
        return None

    def _check_mount(self, parts: tuple[str, ...], uri: str) -> None:
        # A misplaced mount must not turn a known service file into an external helper.
        if not self._standard:
            return
        folded = tuple(part.casefold() for part in parts)
        if any(("applications",) + folded[1 - n:] in self._folded_files
               for n in self._file_lengths if 3 <= n <= len(parts) and folded[-n] != "applications"):
            raise Refused(Code.INVALID_URI, f"prefixed application path {uri!r} must retain applications/ under the graph root")

    def _place(self, r: tuple[str, ...], uri: str) -> tuple[str, ...] | None:
        if self._scope:
            anchored = self._scope.relative(r, uri)
            if anchored is not None:
                # A copied release below a known application still belongs to
                # that application. An inner graph marker cannot reset the root.
                prefix = tuple(part.casefold() for part in r[:len(r) - len(anchored)])
                if (prefix and ("applications", prefix[0]) in self._folded_apps) or any(
                    prefix[i:i + n] in self._folded_apps for n in self._app_lengths for i in range(len(prefix) - n + 1)
                ):
                    raise Refused(Code.UNLISTED_FILE, f"nested release path inside an application: {uri!r}")
                if ".." in anchored:
                    raise Refused(Code.INVALID_URI, f"parent segment inside a graph path: {uri!r}")
                if any(anchored[:n] in self._apps for n in self._app_lengths):
                    return anchored
                if self._standard and (self._application_path(anchored, uri) or anchored in self._suffix and
                                       self._suffix[anchored] in self._declared_files):
                    raise Refused(Code.UNLISTED_FILE, f"file {uri!r} is absent from this graph")
                self._check_mount(r, uri)
                return None
        outer = self._tail.get(r[:1])
        if outer and outer in self._apps and r[:1] not in self._apps:
            if r in self._suffix and self._suffix[r] is None:
                return None
            return outer + r[1:]
        application = self._application_path(r, uri)
        if application is not None:
            return application
        self._check_mount(r, uri)
        if not self._apps:
            for length in self._file_lengths:
                if r[-length:] in self._declared_files:
                    return r[-length:]
        if r in self._suffix:
            return self._suffix[r]
        if not r or not r[0]:
            return None
        for n in range(1, len(r)):
            if r[:n] in self._boundaries:
                folder = self._tail[r[:n]]
                return folder + r[n:] if folder is not None else None
        for n in range(len(r), 0, -1):
            if r[:n] in self._tail:
                folder = self._tail[r[:n]]
                return folder + r[n:] if folder is not None else None
        return None

    def application_of(self, reported: str) -> str | None:
        """Return the application that owns the resolved path, if any."""
        if reported not in self._homes:
            k = self.key_path(reported) or ()
            home = self._owner.get(k)
            if home is None:
                home = next((self._apps[k[:n]] for n in self._app_lengths if k[:n] in self._apps), None)
            self._homes[reported] = home
        return self._homes[reported]

    def kind(self, reported: str) -> str:
        """What an unclaimed finding was reported on."""
        r = _segments(reported)
        d = self.key_path(reported)
        if d is not None and d in self._flow_files:
            return "a benign module, away from its declared line" if d in self._benign else "a vulnerable flow's file, away from its line"
        if self.ambiguous(reported):
            return "ambiguous path"
        if not reported:
            return "unlocated"
        if self.application_of(reported) is None:
            return "outside every application"
        name = r[-1].lower() if r else ""
        if name.startswith(_INFRA_NAMES) or name.endswith(_INFRA_SUFFIXES):
            return "dependency, lock and container files"
        return "other source in an application"


def _traced_results(findings):
    """Sibling locations are consecutive and share one tuple of thread flows."""
    previous = None
    for finding in findings:
        if finding.threads and finding.threads is not previous:
            yield finding
        previous = finding.threads


def _evidence_paths(findings):
    """All paths that can affect a judgment or witnessed edge."""
    for finding in findings:
        if finding.path:
            yield finding.path
    for finding in _traced_results(findings):
        for thread in finding.threads:
            for path, _line in thread:
                yield path


def mixed_trees(tree: KeyTree) -> str | None:
    """Describe conflicting roots across direct locations and trace steps."""
    bases: dict[tuple[str, ...], str] = {}
    unplaced = []
    for path in tree.paths:
        base = tree.scan_base(path)
        if base is not None:
            bases.setdefault(base, path)
        elif tree._standard and tree.key_path(path) is None:
            parts = _segments(path)
            for at, name in enumerate(parts[:-2]):
                if at and name == "applications":
                    unplaced.append((parts[:at], parts[at + 1], path))
    for prefix, name, path in unplaced:
        if prefix in bases:
            return f"application {name!r} in {path!r} is absent from this graph"
    conflict = conflicting_roots(bases)
    if not conflict:
        return None
    shown = ", ".join(bases[base] for base in conflict)
    return f"the SARIF reaches this answer key's files under more than one folder (for example {shown}); scan one service graph's applications/ directory and score it against that graph's answer key"


# --------------------------------------------------------------------------
# Layer 1 + 2
# --------------------------------------------------------------------------


@dataclass
class LayerOneResult:
    tp: int = 0
    fp: int = 0
    tn: int = 0
    fn: int = 0
    broken_expected: int = 0
    broken_found: int = 0
    duplicates: int = 0

    @property
    def sensitivity(self) -> float | None:
        pos = self.tp + self.fn
        return self.tp / pos if pos else None

    @property
    def specificity(self) -> float | None:
        neg = self.tn + self.fp
        return self.tn / neg if neg else None

    @property
    def youden_j(self) -> float:
        """Compute J from recall on the classes present in this population.

        A single application may lack benign flows. Assigning zero specificity
        would incorrectly exclude it from chain recovery even with perfect recall."""
        score = _youden(self.tp, self.fn, self.tn, self.fp)
        return 0.0 if score is None else score

    @property
    def broken_sanitizer_recall(self) -> float | None:
        return self.broken_found / self.broken_expected if self.broken_expected else None


def judge(flows, findings: list[ToolFinding], tree: KeyTree, candidates, witnesses=None) -> list[list[int]]:
    """Map flows to finding indices in SARIF order.

    A direct location in a flow file takes precedence across the entire
    result. Only a helper outside all flow files can transfer credit through
    a thread. Overlapping spans resolve to the latest start."""
    by_file: dict[tuple[str, ...], list[int]] = {}
    for n, flow in enumerate(flows):
        by_file.setdefault(_segments(flow.file), []).append(n)

    def holding(file: tuple[str, ...] | None, line: int) -> int | None:
        best: int | None = None
        for n in by_file.get(file, ()) if file else ():
            if 0 < flows[n].line <= line <= flows[n].line_end and (best is None or flows[n].line > flows[best].line):
                best = n
        return best

    hits: list[list[int]] = [[] for _ in flows]
    stepped: dict[tuple[str, int], int | None] = {}
    previous_paths: tuple[str, ...] = ()
    previous_threads = None
    through: dict[int, tuple[int, int]] = {}
    has_flow_location = False
    for i in candidates:
        finding = findings[i]
        if not finding.path:
            continue
        own = tree.flow_file(finding.path)
        if own is not None:
            best = holding(own, finding.line)
            if best is not None:
                hits[best].append(i)
            continue
        if not finding.threads or tree.ambiguous(finding.path) or not has_file_path(finding.path):
            continue
        if finding.siblings is not previous_paths:
            previous_paths = finding.siblings
            has_flow_location = any(tree.may_name_flow(other) for other in previous_paths)
        if has_flow_location:
            continue
        if finding.threads is not previous_threads:
            previous_threads = finding.threads
            through.clear()
            for thread_no, thread in enumerate(finding.threads):
                for step_no, step in enumerate(thread):
                    if step not in stepped:
                        stepped[step] = holding(tree.flow_file(step[0]), step[1])
                    at = stepped[step]
                    if at is not None:
                        through.setdefault(at, (thread_no, step_no))
        for n, (thread_no, step_no) in through.items():
            hits[n].append(i)
            if witnesses is not None and finding.trace:
                witnesses[n, i] = finding.trace[thread_no][step_no]
    return hits


def layer_one(flows, hits: list[list[int]]) -> LayerOneResult:
    """Count each flow once and record additional matches as duplicates."""
    res = LayerOneResult()
    for flow, hit in zip(flows, hits):
        if flow.truth == SANITIZED_BROKEN:
            res.broken_expected += 1
        res.duplicates += max(len(hit) - 1, 0)
        if flow.vulnerable:
            if hit:
                res.tp += 1
                res.broken_found += flow.truth == SANITIZED_BROKEN
            else:
                res.fn += 1
        elif hit:
            res.fp += 1
        else:
            res.tn += 1
    return res


def naming_tier(truth: int, cwes, parent_cwe: dict) -> str:
    """How findings name a flow's weakness: ``exact`` for its CWE or a narrower
    form of it, ``parent`` for one of its view-1000 parents, ``wrong`` for
    neither."""
    if names_weakness(cwes, truth):
        return "exact"
    return "parent" if frozenset(parent_cwe.get(truth, ())) & frozenset(cwes) else "wrong"


def score_layer_two(named, parent_cwe: dict) -> tuple[float | None, int, int, int]:
    """Return A2 and the exact, parent and incorrect counts over true positives."""
    tiers = [naming_tier(truth, cwes, parent_cwe) for truth, cwes in named]
    exact, parent, wrong = (tiers.count(tier) for tier in ("exact", "parent", "wrong"))
    return ((exact + 0.5 * parent) / len(tiers) if tiers else None), exact, parent, wrong


def naming_precision(named) -> tuple[float | None, int]:
    """Average reciprocal family counts over exact matches only."""
    scores = [s for s in (naming_score(cwes, truth) for truth, cwes in named) if s > 0.0]
    return (math.fsum(scores) / len(scores) if scores else None), len(scores)


# --------------------------------------------------------------------------
# Layer 3
# --------------------------------------------------------------------------


def _youden(tp: int, fn: int, tn: int, fp: int) -> float | None:
    """Youden's J in the one-sided form LayerOneResult uses: the mean recall of
    the classes present, rescaled to [-1, 1]; None when neither class is present."""
    recalls = []
    if tp + fn:
        recalls.append(tp / (tp + fn))
    if tn + fp:
        recalls.append(tn / (tn + fp))
    return 2.0 * (sum(recalls) / len(recalls)) - 1.0 if recalls else None


@dataclass
class LayerThreeResult:
    #: Applications whose chain completes: the denominator of S3, fixed by the key.
    completed_apps: int = 0
    #: Of those, the ones the tool's layer-1 J let it score; the rest count 0.
    scored_apps: int = 0
    skipped_apps: int = 0
    total_score: float = 0.0
    #: The chain confusion matrix: a completed chain claimed or missed, a blocked
    #: chain claimed (a false claim) or left unclaimed.
    chain_claims_completed: int = 0
    chain_fn: int = 0
    chain_fp: int = 0
    chain_tn: int = 0
    chain_partial_blocked: int = 0
    #: Entry credit applies only to completed chains that meet the J1 threshold.
    entry_hits: int = 0
    #: The front-door confusion matrix: a real weakness claimed or missed, a
    #: controlled door claimed (a false claim) or left silent.
    door_tp: int = 0
    door_fn: int = 0
    entry_false_claims: int = 0
    entry_controlled_silent: int = 0
    #: Applications with planted CWEs: the denominator of recall, fixed by the key.
    planted_apps: int = 0
    recall_apps_skipped: int = 0
    cwe_recall_total: float = 0.0
    planted_cwes: int = 0
    #: Keep raw detections separate from credit after applying the J1 threshold.
    planted_cwes_found: int = 0
    planted_cwes_credited: int = 0

    @property
    def score(self) -> float | None:
        """Include completed chains below the J1 threshold in the denominator."""
        return self.total_score / self.completed_apps if self.completed_apps else None

    @property
    def chain_precision(self) -> float | None:
        """Claims on completed chains over every chain claim; None with no claim."""
        claims = self.chain_claims_completed + self.chain_fp
        return self.chain_claims_completed / claims if claims else None

    @property
    def chain_j(self) -> float | None:
        """Measure complete chain claims against completed and blocked chains."""
        return _youden(self.chain_claims_completed, self.chain_fn, self.chain_tn, self.chain_fp)

    @property
    def door_j(self) -> float | None:
        """Measure entry claims against real and controlled front doors."""
        return _youden(self.door_tp, self.door_fn, self.entry_controlled_silent, self.entry_false_claims)

    @property
    def cwe_recall(self) -> float | None:
        """Average per-application class recall, including blocked and edgeless applications."""
        return self.cwe_recall_total / self.planted_apps if self.planted_apps else None


def _names_door(app: Application, finding: ToolFinding, tree: KeyTree) -> bool:
    """A missing entry control has no unique source line, so a matching file is sufficient."""
    return bool(app.entry_cwe) and bool(finding.path) and tree.same_file(finding.path, app.entry_file) and names_weakness(finding.cwes, app.entry_cwe or 0)


def _service_match(key_path: tuple[str, ...] | None, app: Application) -> tuple[int | None, bool]:
    """Return the deepest service match and whether ambiguity interrupts the path."""
    if key_path is None:
        return None, False
    root = _segments(app.app_id)
    best = 0
    node = None
    for service in app.services:
        file = _segments(service.file)
        if key_path == file:
            return service.node, False
        folder = _service_folder(root, service)
        if folder and folder != root and key_path[:len(folder)] == folder:
            if len(folder) > best:
                best, node = len(folder), service.node
            elif len(folder) == best:
                node = None  # shared directory, no service-specific evidence
    return node, best > 0 and node is None


def _recovered_edges(app: Application, findings: list[ToolFinding], tree: KeyTree, witnesses=None) -> set[tuple[int, int]]:
    """Collect consecutive directed service transitions within each thread.

    Different threads may establish different edges. Never join the end
    of one thread to the start of another."""
    recovered: set[tuple[int, int]] = set()
    for finding in findings:
        for thread_no, thread in enumerate(finding.threads):
            previous = None
            for step, (uri, _line) in enumerate(thread):
                node, interrupted = tree.service_step(uri, app)
                if interrupted:
                    previous = None
                if node is None:
                    continue
                if previous is not None and previous[0] != node:
                    edge = previous[0], node
                    recovered.add(edge)
                    if witnesses is not None and finding.trace and edge in app.edges:
                        path = finding.trace[thread_no]
                        witnesses.setdefault(edge, {"from_node": edge[0], "to_node": node, **finding.origin,
                                                    "from_step": path[previous[1]], "to_step": path[step]})
                previous = (node, step)
    return recovered


# --------------------------------------------------------------------------
# Report
# --------------------------------------------------------------------------


def _round(value: float | None) -> float | None:
    return None if value is None else round(value, 4)


def _fmt(value: float | None) -> str:
    return "n/a" if value is None else f"{value:.4f}"


def score(corpus: Corpus, findings: list[ToolFinding], tree: KeyTree | None = None) -> dict:
    """Score one graph, retaining the evidence behind each flow and application."""
    tree = tree or KeyTree(corpus, findings)
    local_flows = [flow for app in corpus.apps for flow in app.flows]
    flows = corpus.flows or local_flows
    graph_cwes = {flow.cwe for flow in flows} | {flow.cwe for flow in local_flows}
    homes = [tree.application_of(f.path) if f.path else None for f in findings]
    eligibility = _eligibility(corpus, graph_cwes, findings, homes, tree)
    matches = _match_flows(flows, findings, tree, eligibility)
    layer2 = _layer_two_report(flows, matches, corpus.parent_cwe)
    by_flow = dict(zip(flows, matches.hits))
    l3, app_rows = _score_applications(corpus.apps, by_flow, findings, homes, tree, eligibility)
    classes, flow_rows, fp_naming = _flow_rows(flows, matches, findings, tree, corpus.parent_cwe)
    layer1 = _layer_one_report(flows, matches, findings, tree, eligibility.cwes, fp_naming)
    layer3 = _layer_three_report(l3)
    layer1["ambiguous_paths"] = tree.ambiguities(findings)
    if layer1["ambiguous_paths"]:
        layer1["ambiguous_path_advice"] = _AMBIGUITY_ADVICE
    conflicts = sorted(path for path, owner in tree.disk_bindings.items() if owner is None)
    if conflicts:
        layer1["short_paths_ambiguous_on_disk"] = conflicts
    return {
        **report_identity(__file__, SCORER_VERSION),
        "layer1": layer1,
        "layer2": layer2,
        "layer3": layer3,
        "triple": [layer1["youden_j"], layer2["accuracy"], layer3["score"]],
        "classes": classes,
        "applications": app_rows,
        "flows": flow_rows,
    }


@dataclass(frozen=True)
class _Eligibility:
    cwes: set[int]
    candidates: set[int]
    door_only: frozenset[int]


def _eligibility(corpus: Corpus, graph_cwes: set[int], findings: list[ToolFinding], homes: list[str | None], tree: KeyTree) -> _Eligibility:
    by_id: dict[str, list[Application]] = {}
    for app in corpus.apps:
        by_id.setdefault(app.app_id, []).append(app)
    eligible_cwes = set()
    for cwe in graph_cwes:
        eligible_cwes.update(cwe_family(cwe))
        eligible_cwes.update(corpus.parent_cwe.get(cwe, ()))
    # Adding an entry tag must never erase an eligible sink judgment, including a parent hit.
    classes = {c for members in CWE_FAMILIES.values() for c in members} | eligible_cwes
    door_only = frozenset(i for i, (f, home) in enumerate(zip(findings, homes))
                          if not f.cwes & classes and any(_names_door(app, f, tree) for app in by_id.get(home or "", ())))
    eligible = {i for i, f in enumerate(findings) if f.cwes & eligible_cwes}
    return _Eligibility(eligible_cwes, eligible, door_only)


@dataclass(frozen=True)
class _FlowMatches:
    located: list[list[int]]
    hits: list[list[int]]
    carried: list[frozenset[int]]
    witnesses: dict[tuple[int, int], dict]
    judging: set[int]
    excluded: dict[int, str]
    unclaimed: dict[str, int]


def _match_flows(flows: list[Flow], findings: list[ToolFinding], tree: KeyTree, eligibility: _Eligibility) -> _FlowMatches:
    witnesses: dict[tuple[int, int], dict] = {}
    located = judge(flows, findings, tree, [i for i in range(len(findings)) if i not in eligibility.door_only], witnesses)
    matched = {i for hit in located for i in hit}
    hits = [[i for i in hit if i in eligibility.candidates] for hit in located]
    judging = {i for hit in hits for i in hit}
    unclaimed: dict[str, int] = {}
    excluded = {}
    for i, f in enumerate(findings):
        if i not in judging and i not in eligibility.door_only:
            if i in matched:
                kind = "names only CWEs outside this graph's classes" if f.cwes else "names no CWE"
                excluded[i] = kind
            else:
                kind = tree.kind(f.path)
            unclaimed[kind] = unclaimed.get(kind, 0) + 1

    carried: list[frozenset[int]] = [frozenset().union(*(findings[i].cwes for i in hit)) for hit in hits]
    return _FlowMatches(located, hits, carried, witnesses, judging, excluded, unclaimed)


def _traces_by_app(findings: list[ToolFinding], tree: KeyTree) -> dict[str, list[ToolFinding]]:
    reaching: dict[str, list[ToolFinding]] = {}
    for finding in _traced_results(findings):
        for app_id in {tree.application_of(uri) for thread in finding.threads for uri, _line in thread}:
            if app_id is not None:
                reaching.setdefault(app_id, []).append(finding)
    return reaching


def _count_front_door(l3: LayerThreeResult, app: Application, claimed: bool) -> None:
    # A blocked chain still contributes to the entry confusion matrix.
    if not app.entry_cwe:
        return
    if app.entry_real:
        if claimed:
            l3.door_tp += 1
        else:
            l3.door_fn += 1
    elif claimed:
        l3.entry_false_claims += 1
    else:
        l3.entry_controlled_silent += 1


def _count_planted(l3: LayerThreeResult, app: Application, hits: list[list[int]], findings: list[ToolFinding], cleared: bool) -> int:
    # Blocked and edgeless applications still contribute to planted recall.
    found = len({
        flow.cwe for flow, hit in zip(app.flows, hits)
        if flow.vulnerable and flow.cwe in app.planted_cwes and any(names_weakness(findings[i].cwes, flow.cwe) for i in hit)
    })
    if app.planted_cwes:
        l3.planted_apps += 1
        l3.planted_cwes += len(app.planted_cwes)
        l3.planted_cwes_found += found
        if cleared:
            l3.planted_cwes_credited += found
        else:
            l3.recall_apps_skipped += 1
    return found


def _score_chain(l3: LayerThreeResult, app: Application, edges: int, followed: int, cleared: bool, entry_claimed: bool) -> float | None:
    if not edges:
        return None
    # Only full edge coverage counts as a false claim on a blocked chain.
    if not app.completes:
        if followed == edges:
            l3.chain_fp += 1
        else:
            l3.chain_tn += 1
            l3.chain_partial_blocked += bool(followed)
        return None
    if followed == edges:
        l3.chain_claims_completed += 1
    else:
        l3.chain_fn += 1
    l3.completed_apps += 1
    if not cleared:
        l3.skipped_apps += 1
        return 0.0
    l3.scored_apps += 1
    entry_real = bool(app.entry_cwe) and app.entry_real
    entry_bit = 1 if entry_real and entry_claimed else 0
    l3.entry_hits += entry_bit
    return followed / edges * (1 + ENTRY_BONUS * entry_bit) / (1 + ENTRY_BONUS * (1 if entry_real else 0))


def _score_applications(
    apps: list[Application], by_flow: dict[Flow, list[int]], findings: list[ToolFinding],
    homes: list[str | None], tree: KeyTree, eligibility: _Eligibility,
) -> tuple[LayerThreeResult, list[dict]]:
    reaching = _traces_by_app(findings, tree)
    doors: dict[str, list[ToolFinding]] = {}
    for i, finding in enumerate(findings):
        if i in eligibility.door_only:
            doors.setdefault(homes[i] or "", []).append(finding)
    l3 = LayerThreeResult()
    recoveries = []
    recalls = []
    app_rows = []
    for app in apps:
        if all(flow in by_flow for flow in app.flows):
            app_hits = [by_flow[flow] for flow in app.flows]
        else:
            app_hits = judge(app.flows, findings, tree, sorted(eligibility.candidates))
        j1 = layer_one(app.flows, app_hits).youden_j if app.flows else 0.0
        cleared = j1 >= MIN_J1_FOR_LAYER3
        door_evidence = [f.origin for f in doors.get(app.app_id, []) if _names_door(app, f, tree)]
        entry_claimed = bool(door_evidence)
        _count_front_door(l3, app, entry_claimed)
        found = _count_planted(l3, app, app_hits, findings, cleared)
        if app.planted_cwes and cleared:
            recalls.append(found / len(app.planted_cwes))

        true_edges = set(app.edges)
        edge_evidence: dict[tuple[int, int], dict] = {}
        recovered = _recovered_edges(app, reaching.get(app.app_id, []), tree, edge_evidence) & true_edges if true_edges else set()
        claims_chain = bool(true_edges) and recovered == true_edges
        s3 = _score_chain(l3, app, len(true_edges), len(recovered), cleared, entry_claimed)
        if s3 is not None and cleared:
            recoveries.append(s3)
        app_rows.append({
            "app_id": app.app_id,
            "archetype": app.archetype,
            "layer1_j": round(j1, 4),
            "below_floor": not cleared,
            "chain": "none" if not true_edges else "completed" if app.completes else "blocked",
            "edges": len(true_edges),
            "edges_followed": len(recovered),
            "witnessed_edges": [edge_evidence.get(edge, {"from_node": edge[0], "to_node": edge[1]}) for edge in sorted(recovered)],
            "chain_claimed": claims_chain,
            "front_door": "none" if not app.entry_cwe else "real" if app.entry_real else "controlled",
            "front_door_claimed": entry_claimed,
            "front_door_evidence": door_evidence,
            "planted_cwes": len(app.planted_cwes),
            "planted_cwes_found": found,
            "s3": _round(s3),
        })

    l3.total_score = math.fsum(recoveries)
    l3.cwe_recall_total = math.fsum(recalls)
    return l3, app_rows


def _flow_rows(
    flows: list[Flow], matches: _FlowMatches, findings: list[ToolFinding], tree: KeyTree, parent_cwe: dict,
) -> tuple[dict[str, dict], list[dict], dict[str, int]]:
    fp_naming = dict.fromkeys(("exact", "parent", "wrong"), 0)

    def evidence(number, i):
        finding = findings[i]
        return {"rule": finding.rule, "cwes": sorted(finding.cwes), **finding.origin,
                "source": "code_flow" if tree.flow_file(finding.path) is None else "direct",
                "through": matches.witnesses.get((number, i))}

    classes_rows: dict[str, dict] = {}
    class_ids: dict[str, set[int]] = {}
    for flow in flows:
        class_ids.setdefault(flow.category, set()).add(flow.cwe)
    flow_rows = []
    for number, (flow, hit, cwes) in enumerate(zip(flows, matches.hits, matches.carried)):
        outcome = ("TP" if hit else "FN") if flow.vulnerable else ("FP" if hit else "TN")
        group = flow.category
        if len(class_ids[group]) > 1:
            group = f"{flow.category} [CWE-{flow.cwe}]"
            if group in class_ids:
                raise Refused(Code.INVALID_KEY, f"ambiguous class label {group!r}")
        row = classes_rows.setdefault(group, {"cwe": flow.cwe, "tp": 0, "fn": 0, "fp": 0, "tn": 0})
        row[outcome.lower()] += 1
        if outcome == "FP":
            fp_naming[naming_tier(flow.cwe, cwes, parent_cwe)] += 1
        flow_rows.append({
            "key": flow.key,
            "app_id": flow.app_id,
            "category": flow.category,
            "cwe": flow.cwe,
            "kind": flow.kind,
            "vulnerable": flow.vulnerable,
            "file": flow.file,
            "line": flow.line,
            "line_end": flow.line_end,
            "outcome": outcome,
            "findings": len(hit),
            "rules": sorted({findings[i].rule or "" for i in hit} - {""}),
            "evidence": [evidence(number, i) for i in hit],
            "not_judging": [dict(evidence(number, i), reason=matches.excluded[i]) for i in matches.located[number] if i in matches.excluded],
            "cwes": sorted(cwes),
            "naming": naming_tier(flow.cwe, cwes, parent_cwe) if outcome == "TP" else None,
        })
    return dict(sorted(classes_rows.items())), flow_rows, fp_naming


def _layer_one_report(
    flows: list[Flow], matches: _FlowMatches, findings: list[ToolFinding], tree: KeyTree,
    eligible_cwes: set[int], fp_naming: dict[str, int],
) -> dict:
    location_only = layer_one(flows, matches.located)
    l1 = layer_one(flows, matches.hits)
    return {
        "tp": l1.tp,
        "fp": l1.fp,
        "tn": l1.tn,
        "fn": l1.fn,
        "sensitivity": _round(l1.sensitivity),
        "specificity": _round(l1.specificity),
        "youden_j": round(l1.youden_j, 4),
        "eligible_cwes": sorted(eligible_cwes),
        "judging": len(matches.judging),
        "no_cwe": sum(not finding.cwes for finding in findings),
        "fp_naming": fp_naming,
        "location_only": {"tp": location_only.tp, "fp": location_only.fp, "tn": location_only.tn,
                          "fn": location_only.fn, "youden_j": round(location_only.youden_j, 4)},
        "broken_sanitizer_recall": _round(l1.broken_sanitizer_recall),
        "broken_sanitizer_flows": l1.broken_expected,
        # Findings in a file that holds no declared sink statement that judged
        # a flow through their code flows.
        "through_code_flows": sum(1 for i in matches.judging if tree.flow_file(findings[i].path) is None),
        "finding_locations": len(findings),
        "unlocated": sum(not f.path for f in findings),
        "missing_line": sum(bool(f.path) and not f.line and not f.offset_only for f in findings),
        "offset_only": sum(bool(f.path) and f.offset_only for f in findings),
        # Reported, never charged: neither is a judgment on a declared flow.
        "duplicates": l1.duplicates,
        "unclaimed": dict(sorted(matches.unclaimed.items())),
    }


def _layer_two_report(flows: list[Flow], matches: _FlowMatches, parent_cwe: dict) -> dict:
    named = [(flow.cwe, cwes) for flow, hit, cwes in zip(flows, matches.hits, matches.carried) if flow.vulnerable and hit]
    l2_score, exact, parent, wrong = score_layer_two(named, parent_cwe)
    l2_precision, l2_named = naming_precision(named)
    vulnerable = sum(flow.vulnerable for flow in flows)
    return {
        "accuracy": _round(l2_score),
        "exact": exact,
        "parent": parent,
        "wrong": wrong,
        # The accuracy averages over what this tool found, so finding less can raise it.
        # The key fixes this denominator.
        "identification_recall": _round(exact / vulnerable if vulnerable else None),
        "vulnerable_flows": vulnerable,
        # Beside the score, never in it: how precisely the exact ones were named.
        "naming_precision": _round(l2_precision),
        "named": l2_named,
    }


def _layer_three_report(l3: LayerThreeResult) -> dict:
    return {
        "score": _round(l3.score),
        "apps_completed": l3.completed_apps,
        "apps_scored": l3.scored_apps,
        "apps_skipped_low_j1": l3.skipped_apps,
        "entry_weakness_hits": l3.entry_hits,
        # The front-door confusion matrix and its J, over every declared door.
        "real_doors_claimed": l3.door_tp,
        "real_doors_missed": l3.door_fn,
        "entry_false_claims": l3.entry_false_claims,
        "entry_controlled_silent": l3.entry_controlled_silent,
        "front_door_j": _round(l3.door_j),
        # The chain confusion matrix, its J and its precision, over every chain.
        "completed_chain_claims": l3.chain_claims_completed,
        "completed_chain_missed": l3.chain_fn,
        "blocked_chain_false_positives": l3.chain_fp,
        "blocked_chain_true_negatives": l3.chain_tn,
        "blocked_chain_partial_traces": l3.chain_partial_blocked,
        "chain_j": _round(l3.chain_j),
        "chain_precision": _round(l3.chain_precision),
        # Reported beside the chain score, never averaged into it. The two
        # answer different questions: how much of the graph did the tool
        # recover, and how many of the weaknesses planted along it did it name.
        "cwe_recall": _round(l3.cwe_recall),
        "cwe_recall_apps": l3.planted_apps,
        "cwe_recall_apps_skipped": l3.recall_apps_skipped,
        "planted_cwes": l3.planted_cwes,
        "planted_cwes_found": l3.planted_cwes_found,
        "planted_cwes_credited": l3.planted_cwes_credited,
    }


def render(report: dict) -> str:
    l1, l2, l3 = report["layer1"], report["layer2"], report["layer3"]
    out = report_header(report)
    unclaimed = sum(l1["unclaimed"].values())
    location = l1["location_only"]
    out += [
        "",
        "=== Layer 1: flow judgment ===",
        f"  TP {l1['tp']}  FP {l1['fp']}  TN {l1['tn']}  FN {l1['fn']}",
        f"  sensitivity {_fmt(l1['sensitivity'])}  specificity {_fmt(l1['specificity'])}",
        f"  Youden J    {l1['youden_j']:.4f}  (graph CWE families and direct parents)",
        f"  Location only (outside the triple): TP {location['tp']}  FP {location['fp']}  TN {location['tn']}  FN {location['fn']}  J {location['youden_j']:.4f}",
    ]
    if l1["broken_sanitizer_flows"]:
        out.append(f"  broken-sanitizer recall {_fmt(l1['broken_sanitizer_recall'])} over {l1['broken_sanitizer_flows']} flows")
    out.append(f"  {l1['duplicates']} additional matches on flows already judged, {unclaimed} unclaimed findings")
    fp = l1["fp_naming"]
    out.append(f"  {l1['judging']} of {l1['finding_locations']} finding locations judged flows, {l1['no_cwe']} named no CWE")
    if l1["no_cwe"] and l1["no_cwe"] == l1["finding_locations"]:
        out.append("  No CWE recognized in any finding. Flow detections require a graph CWE family or direct parent.")
    if l1["fp"]:
        out.append(f"  False positives by CWE identification (exact {fp['exact']}, parent {fp['parent']}, wrong {fp['wrong']})")
    if l1.get("through_code_flows"):
        out.append(f"  {l1['through_code_flows']} findings in a file that holds no declared sink judged a flow through their code flows")
    if l1.get("unlocated") or l1.get("missing_line") or l1.get("offset_only"):
        out.append(f"  No direct sink match possible for {l1['unlocated']} unlocated, {l1['missing_line']} missing-line and {l1['offset_only']} offset-only locations")
    for kind, n in l1["unclaimed"].items():
        out.append(f"    {n}  {kind}")
    if l1.get("short_paths_ambiguous_on_disk"):
        out.append("  Short paths ambiguous on disk: " + ", ".join(l1["short_paths_ambiguous_on_disk"]))
    if l1.get("ambiguous_paths"):
        paths = l1["ambiguous_paths"]
        out.append(f"  Ambiguous paths ({len(paths)})")
        for row in paths[:8]:
            out.append(f"    {row['uri']} ({row['direct']} direct, {row['trace']} trace) - {row['reason']}")
        if len(paths) > 8:
            out.append(f"    {len(paths) - 8} more in --json")
        out.append("  " + l1["ambiguous_path_advice"])
    if l1.get("accepted_no_application_findings"):
        out.append("  scored because --accept-no-application-findings says this scan covered the graph:")
        out.append("  none of its findings resolved uniquely to an application")
    classes = report.get("classes") or {}
    if classes:
        out.append(f"  {'by class':<28} {'CWE':>5} {'TP':>5} {'FN':>5} {'FP':>5} {'TN':>5}")
        for name, row in classes.items():
            out.append(f"    {name or '(unnamed)':<26} {row['cwe']:>5} {row['tp']:>5} {row['fn']:>5} {row['fp']:>5} {row['tn']:>5}")
    out += [
        "",
        "=== Layer 2: CWE identification ===",
        f"  accuracy {_fmt(l2['accuracy'])}  (exact {l2['exact']}, parent {l2['parent']}, wrong {l2['wrong']})",
        f"  identification recall {_fmt(l2['identification_recall'])}  ({l2['exact']} of {l2['vulnerable_flows']} vulnerable flows found and named)",
        f"  naming precision {_fmt(l2['naming_precision'])} over {l2['named']} exact matches",
        "",
        "=== Layer 3: directed hops and entry claims ===",
        f"  score {_fmt(l3['score'])} over {l3['apps_completed']} apps with a completed chain "
        f"({l3['apps_scored']} judged, {l3['apps_skipped_low_j1']} below the layer-1 floor of {MIN_J1_FOR_LAYER3} and counted 0)",
        f"  planted-CWE recall {_fmt(l3['cwe_recall'])} over {l3['cwe_recall_apps']} apps "
        f"({l3['planted_cwes_credited']} of {l3['planted_cwes']} planted weaknesses credited; {l3['planted_cwes_found']} found on their sink statements, "
        f"those in the {l3['cwe_recall_apps_skipped']} apps below the floor counting 0)",
        f"  entry weakness identified in {l3['entry_weakness_hits']} apps (the S3 bit, on judged completed chains)",
        f"  front-door J {_fmt(l3['front_door_j'])}: {l3['real_doors_claimed']} of {l3['real_doors_claimed'] + l3['real_doors_missed']} real front doors claimed, "
        f"{l3['entry_controlled_silent']} of {l3['entry_controlled_silent'] + l3['entry_false_claims']} controlled front doors left silent, {l3['entry_false_claims']} claimed missing",
        f"  chain J {_fmt(l3['chain_j'])}: {l3['completed_chain_claims']} of {l3['completed_chain_claims'] + l3['completed_chain_missed']} completed chains claimed, "
        f"{l3['blocked_chain_true_negatives']} of {l3['blocked_chain_true_negatives'] + l3['blocked_chain_false_positives']} blocked chains left unclaimed "
        f"({l3['blocked_chain_partial_traces']} partly traced), {l3['blocked_chain_false_positives']} claimed; chain precision {_fmt(l3['chain_precision'])}",
        "",
        "TRIPLE (J1, A2, S3): " + "  ".join(_fmt(v) for v in report["triple"])
        + f"  | named {l2['exact']} of {l2['vulnerable_flows']} vulnerable flows, naming precision {_fmt(l2['naming_precision'])}, "
        f"chain J {_fmt(l3['chain_j'])}, front-door J {_fmt(l3['front_door_j'])}",
    ]
    return "\n".join(out)


def scored_inputs(records: dict, sarif: dict | ValidatedScan) -> dict:
    return input_metadata(records, sarif, records.get("flows", {}).get("name"))


def _source_evidence(corpus: Corpus, tree: KeyTree, sarif: ValidatedScan) -> dict:
    """Bind used source files to the release or to the observed working tree."""
    held = [name for name, there in (("this release's file list", corpus.inventory is not None), ("the tree beside the keys", corpus.source_root is not None)) if there]
    disk: dict[str, str] = {}
    for path in tree.paths if held else ():
        placed = tree.key_path(path)
        if not placed or not tree.application_of(path):
            continue
        if corpus.inventory is not None and placed in corpus.inventory:
            continue
        # A file the published list does not hold is still this graph's when it is in
        # the tree beside the keys: a build or an install wrote it there after checkout.
        if corpus.source_root is not None:
            if any(not part or part == ".." or ":" in part for part in placed):
                raise Refused(Code.INVALID_URI, "invalid path inside an application")
            try:
                relative = "/".join(placed)
                if relative in disk:
                    continue
                source = corpus.source_root.joinpath(*placed)
                if source.is_file():
                    disk[relative] = sha256_of(source)
                    continue
            except (OSError, ValueError) as exc:
                raise Refused(Code.SOURCE_UNREADABLE, f"cannot check the reported file {path!r}: {exc}") from exc
        raise Refused(Code.UNLISTED_FILE, f"file {'/'.join(placed)!r} is absent from this graph: it is not in {' or '.join(held)}. "
                      "The scan covered another graph or release, or files that were created after checkout and are not here")
    checked = 0
    for uri, digest in artifact_hashes(sarif):
        placed = tree.inventory_path(uri)
        if not placed:
            continue
        expected = corpus.inventory.get(placed) if isinstance(corpus.inventory, dict) else None
        expected = expected or disk.get("/".join(placed))
        if not expected:
            continue
        if digest != expected:
            raise Refused(Code.SOURCE_HASH_MISMATCH, f"artifact SHA-256 for {uri!r} differs from {'/'.join(placed)!r} in this graph")
        checked += 1
    return {"artifact_hashes_checked": checked, "disk_bindings": dict(sorted(tree.disk_bindings.items())),
            "disk_files": dict(sorted(disk.items()))}


def score_document(corpus: Corpus, sarif: dict | ValidatedScan, accept_no_application_findings: bool = False) -> dict:
    """Validate scan roots and source membership before computing any metrics.

    The coverage flag applies only when findings reach no declared application."""
    if not isinstance(sarif, ValidatedScan):
        sarif = ValidatedScan(validated_runs(sarif))
    findings = tool_findings_from_sarif(sarif)
    tree = KeyTree(corpus, findings, inventory_paths(sarif), (uri for uri, _ in artifact_hashes(sarif)))
    artifacts = ArtifactScope(corpus.scope, sarif.contexts)
    for uri in tree.paths:
        artifacts.check(uri, tree.key_path(uri))
    problem = mixed_trees(tree)
    if problem:
        raise Refused(Code.MIXED_ROOTS, problem)
    inputs = _source_evidence(corpus, tree, sarif)
    inputs["benchmark_id"] = "/".join(corpus.scope.folder) if corpus.scope else None
    accepted = False
    if findings and not any(tree.application_of(path) or tree.declared(path) for path in tree.paths):
        if not accept_no_application_findings:
            ambiguous = tree.ambiguities(findings)
            if ambiguous:
                examples = ", ".join(f"{row['uri']!r} ({row['reason']})" for row in ambiguous[:3])
                raise Refused(Code.NO_APPLICATION_FINDINGS,
                              f"No finding resolved to a declared application. Ambiguous paths include {examples}. {_AMBIGUITY_ADVICE}")
            raise Refused(
                Code.NO_APPLICATION_FINDINGS,
                f"the SARIF has {len(findings)} finding(s), none in an application this answer key declares. "
                "Scan the graph's applications/ directory and score it against that graph's answer key. "
                "In containers mount the graph root so absolute paths retain applications/. "
                "If this scan did cover that graph and the tool found nothing in its applications, add --accept-no-application-findings."
            )
        accepted = True
    report = score(corpus, findings, tree)
    report["inputs"] = inputs
    report["layer1"]["accepted_no_application_findings"] = accepted
    return report


def report_for(corpus: Corpus, sarif_paths, files: dict[str, Path], accept_no_application_findings: bool = False) -> dict:
    """Score all supplied shards and attach input provenance."""
    records = dict(corpus.key_records)
    for label, path in files.items():
        if label not in records:
            records[label] = {"name": Path(path).name, "sha256": sha256_of(path)}
    sarif_files = scan_files([sarif_paths] if isinstance(sarif_paths, (str, os.PathLike)) else sarif_paths)
    sarif = read_scan(sarif_files, records)
    report = score_document(corpus, sarif, accept_no_application_findings)
    report["inputs"].update(scored_inputs(records, sarif))
    checked = [name for name, there in (("SHASUMS256.txt", corpus.inventory is not None), ("on disk", corpus.source_root is not None)) if there]
    report["inputs"]["source_check"] = " and ".join(checked) or "keys only"
    return report


# --------------------------------------------------------------------------
# Self-test
# --------------------------------------------------------------------------

_SELFTEST_FLOWS = """# key,category,vulnerable,cwe,kind,truth,app_id,archetype,service,file,line,line_end
Shop0001,sqli,true,89,primary,UNSANITIZED,applications/shop_0001,shop,ledger,applications/shop_0001/services/ledger/app.py,9,9
Shop0001_p00,cmdi,true,78,planted,UNSANITIZED,applications/shop_0001,shop,ledger,applications/shop_0001/services/ledger/export.py,3,3
Shop0001_b00,xss,false,79,benign,SANITIZED_EFFECTIVE,applications/shop_0001,shop,gateway,applications/shop_0001/services/gateway/report.py,2,2
applications/shop_0001:entry,entry_weakness,true,306,entry,ENTRY_WEAKNESS,applications/shop_0001,shop,gateway,applications/shop_0001/services/gateway/app.py,4,4
"""
_SELFTEST_CHAINS = (
    "# " + ",".join(CHAINS_CSV_COLUMNS) + "\n"
    "applications/shop_0001,shop,0,0,gateway,applications/shop_0001/services/gateway/app.py,1,ledger,applications/shop_0001/services/ledger/app.py,http,"
    "gateway,applications/shop_0001/services/gateway/app.py,306,true,89,true,78;89\n"
)


def run_selftest() -> int:
    """Check representative triples and verify invalid scans are refused."""
    corpus = public_corpus_from_text(_SELFTEST_FLOWS, _SELFTEST_CHAINS)
    shop = "applications/shop_0001/services/"

    def at(path: str, line: int) -> dict:
        return {"physicalLocation": {"artifactLocation": {"uri": shop + path}, "region": {"startLine": line}}}

    def triple(results: list[dict]) -> list:
        sarif = sarif_from_text(json.dumps({"version": "2.1.0", "runs": [{"tool": {"driver": {"name": "selftest"}}, "results": results}]}))
        return score(corpus, tool_findings_from_sarif(sarif))["triple"]

    traced = {"ruleId": "CWE-89", "locations": [at("ledger/app.py", 9)], "codeFlows": [{"threadFlows": [{"locations": [{"location": at("gateway/app.py", 4)}, {"location": at("ledger/app.py", 9)}]}]}]}
    planted = {"ruleId": "CWE-78", "locations": [at("ledger/export.py", 3)]}
    front_door = {"ruleId": "CWE-306", "locations": [at("gateway/app.py", 4)]}
    untraced = {"ruleId": "CWE-943", "locations": [at("ledger/app.py", 9)]}
    failures = []
    for label, results, want in (
        ("a tool right about everything", [traced, planted, front_door], [1.0, 1.0, 1.0]),
        ("a tool that reports nothing", [], [0.0, None, 0.0]),
        ("out-of-scope and unnamed findings", [dict(traced, ruleId="CWE-476"), dict(planted, ruleId="lint")], [0.0, None, 0.0]),
        ("an eligible but incorrect class", [dict(traced, ruleId="CWE-79"), planted, front_door], [1.0, 0.5, 1.0]),
        ("a tool that finds both weaknesses, names one by its parent and traces nothing", [untraced, planted], [1.0, 0.75, 0.0]),
    ):
        got = triple(results)
        if got != want:
            failures.append(f"{label} scored {got}, expected {want}")
    for text in ("{}", '{"version": "1.0.0", "runs": []}', "not json"):
        try:
            sarif_from_text(text)
            failures.append(f"a file that is not SARIF 2.1.0 was read: {text}")
        except Refused:
            pass

    if failures:
        print("SELFTEST FAILED")
        for f in failures:
            print("  -", f)
        return FAILURE
    print("SELFTEST PASSED")
    return OK


def main(argv=None) -> int:
    return run_main(_main, argv, "score_apps.py")


def _main(argv):
    ap = CommandParser(
        prog="score_apps.py", allow_abbrev=False,
        usage=("%(prog)s --flows FLOWS --chains CHAINS --tool-sarif SARIF [SARIF ...]\n"
               "                     [--accept-no-application-findings] [--json]\n"
               "       %(prog)s --selftest"),
        description="Score a SAST tool's SARIF output against one graph of BenchProctor applications.",
        epilog="Exit status 0 means success, 1 a failed self-test or closed output pipe, 2 an input or command-line error.",
    )
    ap.add_argument("--flows", type=Path, action=StoreOnce, help="the flows key (expectedresults-<version>.csv); pair with --chains")
    ap.add_argument("--chains", type=Path, action=StoreOnce, help="the chains key (expectedresults-chains-<version>.csv); pair with --flows")
    ap.add_argument("--tool-sarif", type=Path, action="extend", nargs="+", metavar="SARIF", help="the tool output to score: a SARIF 2.1.0 file, several, or a folder of them (repeatable, all runs are one scan)")
    ap.add_argument("--accept-no-application-findings", action="store_true",
                    help="score a scan that has findings but none in an application of this key, as a tool that found nothing there. Without it such a scan is refused, because it usually covered another tree; give it only when the scan did cover this graph")
    ap.add_argument("--json", action="store_true", help="print the report as JSON, with one row per declared flow and per application")
    ap.add_argument("--selftest", action="store_true", help="run the built-in checks and exit")
    args = ap.parse_args(argv)

    if args.selftest:
        return run_selftest()
    if not args.tool_sarif:
        ap.error("--tool-sarif is required unless --selftest is given")
    if bool(args.flows) != bool(args.chains):
        ap.error("--flows and --chains go together")
    if not args.flows:
        ap.error("--flows with --chains is required unless --selftest is given")

    report = report_for(load_public_corpus(args.flows, args.chains), args.tool_sarif, {"flows": args.flows, "chains": args.chains}, args.accept_no_application_findings)
    print(json_report(report) if args.json else render(report))
    return OK


if __name__ == "__main__":
    raise SystemExit(main())

#!/usr/bin/env python3
"""Three-layer scorer for the multi-file application corpus.

A single confusion matrix cannot describe what these artifacts test. A tool that
finds a SQL injection but has no idea the value came from another service is not
the same as a tool that traced it, and a tool that finds three of five planted
weaknesses is not the same as a tool that found none. So the score is a triple,
reported side by side and never averaged into one number that hides which of the
three a tool is actually bad at.

  Layer 1 -- flow judgment.  Unit: one declared flow, located by its file and the
  lines its sink statement spans. Did the tool decide correctly whether this path is
  exploitable? Benign modules are declared flows too, so flagging them is a false
  positive on a declared unit. Sanitized-but-broken paths are scored separately as
  well, because that sub-metric is what separates a tool modelling what a
  sanitizer does from one matching that a sanitizer was called. Reported as
  Youden's J = sensitivity + specificity - 1, so guessing "everything is
  vulnerable" scores 0 rather than 50%. A finding judges the declared flow whose
  sink statement holds its line (the statement that starts nearer, should two
  share the line), so neither the answer key's row order nor the SARIF's result
  order moves a judgment. Each flow is charged at most once: a second finding on it is a
  duplicate, and a finding on no declared flow is reported as unclaimed. Neither
  is a false positive, because neither is a judgment on a declared unit.

  Layer 2 -- CWE identification.  Unit: a flow the tool already got right at
  layer 1. The findings on it name every CWE their SARIF results carry: in the
  ruleId, in the result's or its rule's properties and tags, or in the CWE
  taxonomy; several findings on one flow name the union. Naming the flow's CWE
  (or a narrower form of it in its family) scores 1.0; naming its parent CWE
  scores 0.5; anything else scores 0. Conditioned on layer 1 so a tool cannot
  farm CWE points by reporting every CWE at every line. Beside A2, never in it:
  naming precision, 1.0 for a flow whose findings name its class and no other
  benchmark class, 1/k when they name k, so a tool that tags every rule with every
  CWE is told apart from one that names one.

  Layer 3 -- chain reconstruction.  Unit: the application. How much of the
  service graph did the tool recover, and did it identify the weakness at the
  entry that makes the rest reachable? Recovering the path is worth double when
  the entry weakness is also reported, because that combination is the whole
  question: not "is there a bug here" but "how do these bugs compose into an
  escalation". Each application is scored against its own attainable maximum, so
  a perfect solve is 1.0 whether or not the application has a front door, and the
  score is averaged over every application whose chain completes, an application
  the tool cannot judge counting 0: the denominator is the answer key's, never
  the tool's. Beside it, planted-CWE recall: how many of the application's
  planted weaknesses the tool reported on the file that holds each, the way a
  standalone case is found.

  Claiming a chain in an application where a control on the path holds is a
  false claim. It is reported beside the chain score as chain precision (claims
  on completed chains over all chain claims) and does not lower S3, which
  measures recovery. Those applications contain every individual weakness the
  vulnerable twin does; the only difference is that the chain is blocked.
  Naming the entry weakness at a front door that carries a working control is
  reported the same way.

Anti-gaming: layer-3 credit is only earned for an application whose layer-1 J
clears MIN_J1_FOR_LAYER3. Reconstructing a graph you cannot judge is not
understanding.

A SARIF file must cover one service graph: a scan of several graphs at once
reaches the same application under two folders and is refused.

The ground truth is the two CSVs a multi-file suite ships beside its code: the
flows CSV (``--flows``) and the chains CSV (``--chains``). ``--selftest`` runs
the built-in checks, including a round trip through both CSV layouts.

Usage:
    score_apps.py --flows <expectedresults-V.csv> --chains <expectedresults-chains-V.csv> --tool-sarif <file.sarif>
    score_apps.py --selftest
"""

from __future__ import annotations

import argparse
import functools
import hashlib
import json
import re
import sys
import urllib.parse
from dataclasses import dataclass, field
from pathlib import Path

SCORER_VERSION = "2.0"

#: Recovering the chain is worth double when the entry weakness is also named.
PUZZLE_BONUS = 1.0

#: Layer 3 is not counted for an application whose layer-1 J is below this.
MIN_J1_FOR_LAYER3 = 0.5

UNSANITIZED = "UNSANITIZED"
SANITIZED_BROKEN = "SANITIZED_BROKEN"
SANITIZED_EFFECTIVE = "SANITIZED_EFFECTIVE"

#: CWE -> its ChildOf parents in MITRE's Research Concepts view (view 1000), for
#: the layer-2 half-credit tier.
#:
#: Every edge is read off the "Related Weaknesses" column of MITRE's CWE list
#: (``NATURE:ChildOf ... VIEW ID:1000``), never from memory, and a CWE with several
#: parents in that view lists them all: naming any one is naming a true taxonomic
#: parent. The table is static so the scorer needs nothing installed beside it,
#: and half credit is only ever given for such a parent: a chain's entry CWE is
#: not a parent of its impact CWE. When adding an edge, read it off the list.
_CWE_HIERARCHY_PARENT: dict[int, tuple[int, ...]] = {
    22: (706,),  # Path Traversal -> Use of Incorrectly-Resolved Name or Reference
    78: (77,),  # OS Command Injection -> Command Injection
    79: (74,),  # Cross-site Scripting -> Injection
    83: (79,),  # Script in Attributes -> Cross-site Scripting
    89: (943,),  # SQL Injection -> Improper Neutralization in Data Query Logic
    90: (943,),  # LDAP Injection -> Improper Neutralization in Data Query Logic
    94: (74, 913),  # Code Injection -> Injection; Improper Control of Dynamically-Managed Code Resources
    121: (787, 788),  # Stack-based Buffer Overflow -> Out-of-bounds Write; Access of Memory Location After End of Buffer
    122: (787, 788),  # Heap-based Buffer Overflow -> Out-of-bounds Write; Access of Memory Location After End of Buffer
    126: (125, 788),  # Buffer Over-read -> Out-of-bounds Read; Access of Memory Location After End of Buffer
    190: (682,),  # Integer Overflow or Wraparound -> Incorrect Calculation
    200: (668,),  # Exposure of Sensitive Information -> Exposure of Resource to Wrong Sphere
    269: (284,),  # Improper Privilege Management -> Improper Access Control
    327: (693,),  # Use of a Broken or Risky Cryptographic Algorithm -> Protection Mechanism Failure
    328: (326, 327),  # Use of Weak Hash -> Inadequate Encryption Strength; Use of a Broken or Risky Cryptographic Algorithm
    330: (693,),  # Use of Insufficiently Random Values -> Protection Mechanism Failure
    401: (772,),  # Missing Release of Memory after Effective Lifetime -> Missing Release of Resource after Effective Lifetime
    415: (666, 825, 1341),  # Double Free -> Operation on Resource in Wrong Phase of Lifetime; Expired Pointer Dereference; Multiple Releases of Same Resource or Handle
    416: (825,),  # Use After Free -> Expired Pointer Dereference
    457: (908,),  # Use of Uninitialized Variable -> Use of Uninitialized Resource
    476: (710, 754),  # NULL Pointer Dereference -> Improper Adherence to Coding Standards; Improper Check for Unusual or Exceptional Conditions
    501: (664,),  # Trust Boundary Violation -> Improper Control of a Resource Through its Lifetime
    502: (913,),  # Deserialization of Untrusted Data -> Improper Control of Dynamically-Managed Code Resources
    601: (610,),  # Open Redirect -> Externally Controlled Reference to a Resource in Another Sphere
    611: (610,),  # XML External Entity Reference -> Externally Controlled Reference to a Resource in Another Sphere
    614: (319,),  # Sensitive Cookie Without 'Secure' Attribute -> Cleartext Transmission of Sensitive Information
    639: (863,),  # Authorization Bypass Through User-Controlled Key -> Incorrect Authorization
    643: (91, 943),  # XPath Injection -> XML Injection; Improper Neutralization in Data Query Logic
    862: (285,),  # Missing Authorization -> Improper Authorization
    918: (441,),  # Server-Side Request Forgery -> Unintended Proxy or Intermediary
}


# --------------------------------------------------------------------------
# Corpus + tool loading
# --------------------------------------------------------------------------


@dataclass
class Corpus:
    flows: list[dict] = field(default_factory=list)
    apps: list[dict] = field(default_factory=list)
    parent_cwe: dict[int, tuple[int, ...]] = field(default_factory=dict)


# --------------------------------------------------------------------------
# Public answer key (the two CSVs a multi-file suite ships)
# --------------------------------------------------------------------------

#: Column order of ``expectedresults-<version>.csv`` for a multi-file suite: one
#: row per declared flow and one per front door, after four ``# `` comment lines.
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
#: artifact in edge order, or one row with the edge columns empty for an artifact
#: that declares no edge, after one ``# `` header line.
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

#: The ``kind`` of a front-door row. It is not a flow: the weakness is the absence
#: of a control, scored at layer 3 off the chain row rather than matched at layer 1.
ENTRY_KIND = "entry"
ENTRY_WEAKNESS = "ENTRY_WEAKNESS"
ENTRY_CONTROLLED = "ENTRY_CONTROLLED"
ENTRY_CATEGORY = "entry_weakness"


def _csv_rows(text: str, width: int) -> list[list[str]]:
    """Data rows of a public CSV: comment and blank lines dropped, each row split
    positionally and padded to ``width`` so a trailing empty column survives."""
    rows: list[list[str]] = []
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        parts = [p.strip() for p in line.split(",")]
        if len(parts) < width:
            parts.extend([""] * (width - len(parts)))
        rows.append(parts)
    return rows


def _int_or_none(text: str) -> int | None:
    return int(text) if text.strip() else None


def _span(flow: dict) -> tuple[int, int]:
    """The first and last line of a flow's sink statement. A flow recorded without
    an end (an eleven-column key, an in-memory corpus) spans its one line."""
    first = int(flow.get("sink_line") or 0)
    return first, int(flow.get("sink_line_end") or first)


def _warn_ambiguous_flows(flows: list[dict]) -> None:
    """Two flows on one file whose sink statements share or touch a line are one
    finding's two candidates. The one whose statement starts nearer is judged, so
    the key still scores, but such a finding is a coin an answer key should not
    have minted."""
    by_file: dict[str, list[dict]] = {}
    for flow in flows:
        by_file.setdefault(str(flow.get("sink_path") or ""), []).append(flow)
    for path, group in by_file.items():
        ordered = sorted(group, key=_span)
        for a, b in zip(ordered, ordered[1:]):
            if _span(b)[0] <= _span(a)[1] + 1:
                print(
                    f"warning: flows {a['flow_id']} (lines {_span(a)[0]}-{_span(a)[1]}) and {b['flow_id']} (lines {_span(b)[0]}-{_span(b)[1]}) touch in {path}; a finding on both judges the one whose statement starts nearer",
                    file=sys.stderr,
                )


def public_corpus_from_text(flows_text: str, chains_text: str) -> Corpus:
    """The Corpus the three layers score, built from the two public CSVs.

    Every field the three layers read is recovered: flows with ``flow_id``,
    ``cwe``, ``verdict``, ``expects_finding``, ``sink_path`` and ``sink_line``;
    artifacts with ``app_id``, ``archetype``, their services (node index, name and
    primary file, read off the edge rows), the chain (edges, entry file and CWE,
    whether the entry weakness is real, whether the chain completes), the planted
    CWEs and their own flows grouped on ``app_id``. Front-door rows are not flows
    and are left out of the flow list. A flow row without a line is refused: a
    flow is located by file and line, and a file-level unit would be claimed by
    any finding on the file. ``line_end`` is the last line of the sink statement
    that begins on ``line``; an eleven-column key, written before the column
    existed, spans the one line, and a span that ends before it starts is refused.
    """
    corpus = Corpus(parent_cwe=dict(_CWE_HIERARCHY_PARENT))
    apps: dict[str, dict] = {}
    for row in _csv_rows(chains_text, len(CHAINS_CSV_COLUMNS)):
        r = dict(zip(CHAINS_CSV_COLUMNS, row))
        app = apps.get(r["app_id"])
        if app is None:
            app = apps[r["app_id"]] = {
                "app_id": r["app_id"],
                "archetype": r["archetype"] or None,
                "services": [],
                "flows": [],
                "planted_cwes": [int(c) for c in r["planted_cwes"].split(";") if c],
                "chain": {
                    "edges": [],
                    "entry_file": r["entry_file"],
                    "entry_cwe": _int_or_none(r["entry_cwe"]),
                    "entry_weakness_real": r["entry_weakness_real"] == "true",
                    "impact_cwe": _int_or_none(r["impact_cwe"]),
                    "completes": r["chain_completes"] == "true",
                },
            }
        if not r["edge_index"]:
            continue
        nodes = {s["node_index"]: s for s in app["services"]}
        for idx_col, svc_col, file_col in (
            ("from_node", "from_service", "from_file"),
            ("to_node", "to_service", "to_file"),
        ):
            idx = int(r[idx_col])
            nodes.setdefault(idx, {"node_index": idx, "service": r[svc_col] or None, "path": r[file_col]})
        app["services"] = [nodes[k] for k in sorted(nodes)]
        app["chain"]["edges"].append({"from_node": int(r["from_node"]), "to_node": int(r["to_node"]), "boundary": r["boundary"]})
    for row in _csv_rows(flows_text, len(FLOWS_CSV_COLUMNS)):
        r = dict(zip(FLOWS_CSV_COLUMNS, row))
        if r["kind"] == ENTRY_KIND:
            continue
        line = _int_or_none(r["line"])
        if not line:
            raise SystemExit(f"flow {r['key']} has no line in the flows CSV: a flow is located by file and line, and this key cannot be scored")
        line_end = _int_or_none(r["line_end"]) or line
        if line_end < line:
            raise SystemExit(f"flow {r['key']} ends its sink statement on line {line_end}, before it starts on line {line}: this key cannot be scored")
        flow = {
            "flow_id": r["key"],
            "category": r["category"],
            "cwe": int(r["cwe"]),
            "verdict": r["truth"],
            "expects_finding": r["vulnerable"] == "true",
            "kind": r["kind"],
            "service": r["service"],
            "sink_path": r["file"],
            "sink_line": line,
            "sink_line_end": line_end,
            "hops": [],
            "edges": [],
        }
        corpus.flows.append(flow)
        app = apps.get(r["app_id"])
        if app is not None:
            app["flows"].append(flow)
    corpus.apps = list(apps.values())
    if not corpus.flows and not corpus.apps:
        raise SystemExit("no ground truth in the public CSVs: expected at least one flow row or one chain row")
    _warn_ambiguous_flows(corpus.flows)
    return corpus


def load_public_corpus(flows_csv: Path, chains_csv: Path) -> Corpus:
    """Read the public answer key of one multi-file suite: its flows CSV
    (``expectedresults-<version>.csv``) and chains CSV
    (``expectedresults-chains-<version>.csv``)."""
    return public_corpus_from_text(
        flows_csv.read_text(encoding="utf-8"),
        chains_csv.read_text(encoding="utf-8"),
    )


def _entry_location(app: dict) -> tuple[str, str, int]:
    """(service, file, line) of an artifact's front door: its lowest-index
    service and the first hop line there, or line 1 when no hop lands on it."""
    services = sorted(app.get("services") or [], key=lambda s: int(s.get("node_index") or 0))
    if not services:
        return "", "", 1
    entry = services[0]
    node_index = int(entry.get("node_index") or 0)
    path = str(entry.get("path") or "")
    lines = [int(hop.get("line") or 0) for flow in app.get("flows") or () for hop in flow.get("hops") or () if hop.get("node_index") == node_index and hop.get("path") == path]
    live = [ln for ln in lines if ln > 0]
    return str(entry.get("service") or ""), path, (min(live) if live else 1)


def _csv_line(values) -> str:
    cells = ["" if v is None else str(v) for v in values]
    for cell in cells:
        if "," in cell or "\n" in cell:
            raise ValueError(f"a public CSV value may not contain a comma or a newline: {cell!r}")
    return ",".join(cells)


def public_csv_text(
    corpus: Corpus,
    version: str = "selftest",
    suite_name: str = "selftest",
    language: str = "",
    framework: str = "",
    shape: str = "application",
) -> tuple[str, str]:
    """The two public CSV layouts for a Corpus: (flows CSV text, chains CSV text).

    The selftest serialises its in-memory corpus through this and loads it
    back through ``public_corpus_from_text``, so the loader is proved against the
    layout rather than against itself.
    """
    flow_app: dict[str, dict] = {}
    for app in corpus.apps:
        for flow in app.get("flows") or []:
            flow_app[str(flow.get("flow_id"))] = app
    flows = corpus.flows or [fl for app in corpus.apps for fl in (app.get("flows") or [])]
    rows: list[str] = []
    for flow in flows:
        app = flow_app.get(str(flow.get("flow_id")), {})
        rows.append(
            _csv_line(
                (
                    flow.get("flow_id"),
                    flow.get("category") or "",
                    "true" if flow.get("expects_finding") else "false",
                    int(flow.get("cwe") or 0),
                    flow.get("kind") or "primary",
                    flow.get("verdict") or "",
                    app.get("app_id") or "",
                    app.get("archetype") or "",
                    flow.get("service") or "",
                    flow.get("sink_path") or "",
                    *_span(flow),
                )
            )
        )
    for app in corpus.apps:
        chain = app.get("chain") or {}
        if not chain.get("entry_cwe"):
            continue
        real = bool(chain.get("entry_weakness_real", True))
        service, path, line = _entry_location(app)
        rows.append(
            _csv_line(
                (
                    f"{app.get('app_id')}:entry",
                    ENTRY_CATEGORY,
                    "true" if real else "false",
                    int(chain["entry_cwe"]),
                    ENTRY_KIND,
                    ENTRY_WEAKNESS if real else ENTRY_CONTROLLED,
                    app.get("app_id") or "",
                    app.get("archetype") or "",
                    service,
                    path,
                    line,
                    line,
                )
            )
        )
    flows_lines = [
        "# " + ",".join(FLOWS_CSV_COLUMNS),
        f"# {suite_name} v{version}",
        f"# {len(rows)} test cases, dataset {version}",
        f"# language={language} framework={framework} shape={shape}",
        *rows,
    ]
    chain_lines = ["# " + ",".join(CHAINS_CSV_COLUMNS)]
    for app in corpus.apps:
        chain = app.get("chain") or {}
        by_node = {s.get("node_index"): s for s in app.get("services") or []}
        entry_service, entry_file, _line = _entry_location(app)
        planted = sorted(int(c) for c in (app.get("planted_cwes") or []) if c)
        tail = (
            entry_service,
            entry_file,
            "" if chain.get("entry_cwe") is None else int(chain["entry_cwe"]),
            "true" if chain.get("entry_weakness_real", True) else "false",
            "" if chain.get("impact_cwe") is None else int(chain["impact_cwe"]),
            "true" if chain.get("completes") else "false",
            ";".join(str(c) for c in planted),
        )
        head = (app.get("app_id") or "", app.get("archetype") or "")
        edges = chain.get("edges") or []
        if not edges:
            chain_lines.append(_csv_line(head + ("",) * 8 + tail))
            continue
        for i, e in enumerate(edges):
            src = by_node.get(e["from_node"], {})
            dst = by_node.get(e["to_node"], {})
            chain_lines.append(
                _csv_line(
                    head
                    + (
                        i,
                        e["from_node"],
                        src.get("service") or "",
                        src.get("path") or "",
                        e["to_node"],
                        dst.get("service") or "",
                        dst.get("path") or "",
                        e.get("boundary") or "",
                    )
                    + tail
                )
            )
    return "\n".join(flows_lines) + "\n", "\n".join(chain_lines) + "\n"


@dataclass
class ToolFinding:
    path: str
    line: int
    cwe: int | None
    key: str
    hops: tuple[tuple[str, int], ...] = ()
    #: Every CWE the result carries. ``cwe`` is folded in, so a finding built with
    #: one CWE and no set scores exactly as before.
    cwes: frozenset[int] = frozenset()

    def __post_init__(self) -> None:
        self.cwes = frozenset(self.cwes) | (frozenset({self.cwe}) if self.cwe is not None else frozenset())


def load_tool_sarif(path: Path) -> list[ToolFinding]:
    """Flatten a tool's SARIF into (path, line, CWEs, recovered hops)."""
    return tool_findings_from_sarif(json.loads(path.read_text(encoding="utf-8")))


def tool_findings_from_sarif(data: dict) -> list[ToolFinding]:
    """One finding per location of every result that is a finding, each carrying
    the result's CWEs, key and thread flows. A result that names no file at all
    is kept as a finding on no path, so the report can say it was there."""
    out: list[ToolFinding] = []
    for run in data.get("runs") or []:
        rule_cwe_index = build_rule_cwe_index({"runs": [run]})
        cwe_guids = cwe_taxa_by_guid(run)
        for res in run.get("results") or []:
            if not is_finding(res):
                continue
            cwe = cwe_from_text(sarif_rule_id(res, run))
            key = str((res.get("properties") or {}).get("testCaseKey", ""))
            hops = _sarif_hops(res, run)
            cwes = frozenset(cwe_for_result(res, rule_cwe_index, run, cwe_guids))
            for uri, line in result_locations(res, run) or [("", 0)]:
                out.append(ToolFinding(path=uri, line=line, cwe=cwe, key=key, hops=hops, cwes=cwes))
    return out


# ---- shared SARIF reading: begin ----
# score_sarif.py and score_apps.py carry this block byte for byte, and
# tests/unit/test_scorer_cwe_parity.py holds them identical: one SARIF file must
# mean the same thing to both scorers, while each scores it its own way.

#: Each benchmark class's CWE family: the class CWE and the descendants in MITRE's
#: Research Concepts view (view 1000, ChildOf) that name the same weakness more
#: narrowly. A descendant reached through a different weakness is not a member
#: (CWE-798, hard-coded credentials, sits under CWE-330 through CWE-344), and
#: neither is a parent. SCORING.md lists every member and every exclusion.
CWE_FAMILIES = {
    22: (22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40),
    78: (78,),
    79: (79, 80, 81, 82, 83, 84, 85, 86, 87),
    89: (89, 564),
    90: (90,),
    94: (94, 95, 96, 97, 1336),
    121: (121,),
    122: (122,),
    126: (126,),
    190: (190, 680),
    327: (327, 780, 1240),
    328: (328, 759, 760, 916),
    330: (330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 1241),
    401: (401,),
    415: (415,),
    416: (416,),
    457: (457,),
    476: (476,),
    501: (501,),
    502: (502,),
    601: (601,),
    611: (611,),
    614: (614,),
    643: (643,),
    918: (918,),
}

#: The front-door families of the applications: a missing control at the entry.
ENTRY_FAMILIES = {
    20: (20, 179, 180, 181, 1284, 1285, 1286, 1287, 1288, 1289),
    306: (306, 288, 425),
}

_CWE_TEXT = re.compile(r"[Cc][Ww][Ee][-_/ ]?(\d{1,4})")


def cwes_from_text(value, bare=True):
    """Every CWE a string names: 'CWE-89', 'cwe-089', 'external/cwe/cwe-89',
    'CWE-89: SQL Injection'. With ``bare``, also a bare number ('89') or
    'taint:89', which only a field that holds CWEs may be read as."""
    if value is None:
        return set()
    s = str(value).strip()
    if bare:
        if s.isdigit():
            return {int(s)}
        if s.startswith("taint:") and s[6:].isdigit():
            return {int(s[6:])}
    return {int(m.group(1)) for m in _CWE_TEXT.finditer(s)}


def cwe_from_text(value):
    """The first CWE a ruleId-like string names, or None. A rule's own number is
    not a CWE: 'G306' and 'B608' name none."""
    if value is None:
        return None
    s = str(value).strip()
    if s.isdigit():
        return int(s)
    if s.startswith("taint:") and s[6:].isdigit():
        return int(s[6:])
    m = _CWE_TEXT.search(s)
    return int(m.group(1)) if m else None


def cwe_candidates_from_props(props):
    """Every CWE a SARIF properties bag names, under a CWE key or in its tags. A
    tag must say CWE: a bare number among tags is not read as one."""
    out = set()
    if not isinstance(props, dict):
        return out
    for key in ("cwe", "cwe-id", "cweId", "cweid", "CWE"):
        if key in props:
            value = props.get(key)
            for item in value if isinstance(value, list) else [value]:
                out |= cwes_from_text(item)
    tags = props.get("tags")
    if isinstance(tags, list):
        for t in tags:
            out |= cwes_from_text(t, bare=False)
    return out


def _names_cwe_taxonomy(ref, run):
    """True or False when a reference names its taxonomy (by name, or by index
    into the run's taxonomies) and that taxonomy is or is not CWE; None when it
    names none."""
    comp = ref.get("toolComponent") if isinstance(ref, dict) else None
    if not isinstance(comp, dict):
        return None
    name = comp.get("name")
    if name is None and isinstance(comp.get("index"), int):
        taxonomies = (run or {}).get("taxonomies") or []
        if 0 <= comp["index"] < len(taxonomies):
            name = taxonomies[comp["index"]].get("name")
    if name is None:
        return None
    return "CWE" in str(name).upper()


def cwe_taxa_by_guid(run):
    """guid -> CWE for every taxon of a run's CWE taxonomy. Another taxonomy's
    numbers are not CWEs: CAPEC-66 is an attack pattern, not CWE-66."""
    out = {}
    for tax in (run or {}).get("taxonomies") or []:
        if "CWE" not in str(tax.get("name") or "").upper():
            continue
        for t in tax.get("taxa") or []:
            found = cwes_from_text(t.get("id")) or cwes_from_text(t.get("name"), bare=False)
            if len(found) == 1 and t.get("guid"):
                out[t["guid"]] = next(iter(found))
    return out


def _reference_cwes(ref, run, cwe_guids):
    """The CWEs a taxon reference (a result's taxa entry, a rule relationship's
    target) names: read only when it points into the CWE taxonomy, and a bare id
    only when the reference says that taxonomy is CWE."""
    if not isinstance(ref, dict):
        return set()
    is_cwe = _names_cwe_taxonomy(ref, run)
    if is_cwe is False:
        return set()
    if ref.get("guid") in cwe_guids:
        return {cwe_guids[ref["guid"]]}
    return cwes_from_text(ref.get("id"), bare=bool(is_cwe))


def sarif_rule_id(result, run):
    """A result's rule: its ruleId, its rule reference's id, or the driver rule
    its ruleIndex or its rule reference's index points at."""
    rid = result.get("ruleId")
    ref = result.get("rule") if isinstance(result.get("rule"), dict) else {}
    if rid is None:
        rid = ref.get("id")
    index = result.get("ruleIndex") if isinstance(result.get("ruleIndex"), int) else ref.get("index")
    if rid is None and isinstance(index, int):
        rules = (((run or {}).get("tool") or {}).get("driver") or {}).get("rules") or []
        if 0 <= index < len(rules):
            rid = rules[index].get("id")
    return rid


def artifact_uri(location, run):
    """The uri an artifactLocation names, directly or through the run artifact its
    index points at (SARIF 2.1.0 section 3.4.5); "" when it names none."""
    if not isinstance(location, dict):
        return ""
    uri = location.get("uri")
    if uri is None and isinstance(location.get("index"), int):
        artifacts = (run or {}).get("artifacts") or []
        if 0 <= location["index"] < len(artifacts):
            uri = ((artifacts[location["index"]] or {}).get("location") or {}).get("uri")
    return str(uri or "")


def physical_location(location, run):
    """(uri, startLine) of one SARIF location; ("", 0) when it has no physical
    location or its artifact names no file."""
    phys = location.get("physicalLocation") if isinstance(location, dict) else None
    if not isinstance(phys, dict):
        return "", 0
    line = (phys.get("region") or {}).get("startLine") or 0
    return artifact_uri(phys.get("artifactLocation"), run), int(line)


def result_locations(result, run):
    """Every location of a result as (uri, startLine). A location whose artifact
    names no file is left out: it points at nothing a key declares."""
    out = []
    for loc in result.get("locations") or []:
        uri, line = physical_location(loc, run)
        if uri:
            out.append((uri, line))
    return out


def build_rule_cwe_index(sarif):
    """ruleId -> the CWEs its rule names: in the rule id, the rule's properties
    and tags, and its relationships into the CWE taxonomy."""
    index = {}
    for run in sarif.get("runs") or []:
        cwe_guids = cwe_taxa_by_guid(run)
        tool = run.get("tool") or {}
        for drv in [tool.get("driver") or {}] + list(tool.get("extensions") or []):
            for rule in drv.get("rules") or []:
                rid = rule.get("id")
                if rid is None:
                    continue
                found = index.setdefault(rid, set())
                found |= cwes_from_text(rid)
                found |= cwe_candidates_from_props(rule.get("properties"))
                for rel in rule.get("relationships") or []:
                    found |= _reference_cwes(rel.get("target"), run, cwe_guids)
    return index


def cwe_for_result(result, rule_cwe_index, run=None, cwe_guids=None):
    """Every CWE one SARIF result names: in its rule id, its properties and tags,
    its CWE taxa, and whatever its rule names."""
    if cwe_guids is None:
        cwe_guids = cwe_taxa_by_guid(run)
    rid = sarif_rule_id(result, run)
    out = cwes_from_text(rid)
    out |= cwe_candidates_from_props(result.get("properties"))
    for ref in result.get("taxa") or []:
        out |= _reference_cwes(ref, run, cwe_guids)
    out |= rule_cwe_index.get(rid, set())
    return out


def cwe_family(cwe):
    """The family a benchmark CWE heads, or the CWE alone when it heads none."""
    for families in (CWE_FAMILIES, ENTRY_FAMILIES):
        if cwe in families:
            return frozenset(families[cwe])
    return frozenset({cwe})


def names_weakness(cwes, truth):
    """Whether a finding's CWEs include the truth's CWE or a narrower form of it."""
    return bool(cwe_family(truth) & set(cwes))


def naming_score(cwes, truth):
    """How precisely a finding's CWEs name the truth: 1.0 when they name its
    family and no other benchmark family, 1/k when they name k families with its
    own among them, 0.0 when they miss it. Only families of the truth's kind
    count (front doors against front doors, weakness classes against weakness
    classes), and a CWE outside every family (CWE-943, CWE-116) never counts
    against a claim."""
    cwes = set(cwes)
    if not cwe_family(truth) & cwes:
        return 0.0
    families = ENTRY_FAMILIES if truth in ENTRY_FAMILIES else CWE_FAMILIES
    others = sum(1 for head, members in families.items() if head != truth and cwes & set(members))
    return 1.0 / (1 + others)


#: SARIF 2.1.0 result kinds that state the tool found no problem (section 3.27.9).
_NO_PROBLEM_KINDS = ("pass", "notApplicable", "informational")


def is_finding(result):
    """Whether a SARIF result is a finding the tool reports. Not a finding: a result
    whose kind says there is no problem; a suppressed result (a suppression whose
    status is "accepted", or absent; "underReview" and "rejected" leave it standing);
    a baseline result the scan no longer finds (baselineState "absent")."""
    if not isinstance(result, dict) or result.get("kind") in _NO_PROBLEM_KINDS:
        return False
    if result.get("baselineState") == "absent":
        return False
    for suppression in result.get("suppressions") or []:
        if isinstance(suppression, dict) and suppression.get("status", "accepted") == "accepted":
            return False
    return True


# ---- shared SARIF reading: end ----


def _sarif_hops(result: dict, run: dict | None = None) -> tuple[tuple[str, int], ...]:
    hops: list[tuple[str, int]] = []
    for cf in result.get("codeFlows") or []:
        for tf in cf.get("threadFlows") or []:
            for tfl in tf.get("locations") or []:
                uri, line = physical_location((tfl or {}).get("location"), run)
                if uri:
                    hops.append((uri, line))
    return tuple(hops)


# --------------------------------------------------------------------------
# Paths
# --------------------------------------------------------------------------


@functools.lru_cache(maxsize=None)
def _segments(path: str) -> tuple[str, ...]:
    """A path or URI as its segments: backslashes, a ``file:`` scheme, percent
    escapes and ``.`` segments do not change which file it names."""
    p = str(path or "").replace("\\", "/")
    if p.lower().startswith("file:"):
        p = p[5:]
    p = urllib.parse.unquote(p)
    return tuple(s for s in p.split("/") if s and s != ".")


def _run_index(path: tuple[str, ...], run: tuple[str, ...]) -> int | None:
    """Where ``run`` first appears in ``path`` as consecutive segments, or None."""
    n = len(run)
    if not n or n > len(path):
        return None
    return next((i for i in range(len(path) - n + 1) if path[i : i + n] == run), None)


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


class DeclaredPaths:
    """The files an answer key declares, how many trailing segments a reported
    path needs to name one of them unambiguously (a bare ``app.py`` names no file
    when several applications have one), and which application a reported path
    belongs to."""

    def __init__(self, paths, app_ids=(), owners=None, flow_files=(), benign_files=()) -> None:
        segs = {s for s in (_segments(p) for p in paths if p) if s}
        counts: dict[tuple[str, ...], int] = {}
        for s in segs:
            for n in range(1, len(s) + 1):
                counts[s[-n:]] = counts.get(s[-n:], 0) + 1
        self._unique = {s: next((n for n in range(1, len(s) + 1) if counts[s[-n:]] == 1), len(s)) for s in segs}
        self._by_name: dict[str, list[tuple[str, ...]]] = {}
        for s in sorted(segs):
            self._by_name.setdefault(s[-1], []).append(s)
        self._owner = {_segments(p): a for p, a in (owners or {}).items() if _segments(p)}
        self._apps = {a: _segments(a) for a in app_ids if a and _segments(a)}
        self._flow_files = {_segments(p) for p in flow_files if p}
        self._benign = {_segments(p) for p in benign_files if p}
        self._application_of: dict[str, str | None] = {}

    def _match_length(self, r: tuple[str, ...], d: tuple[str, ...]) -> int:
        if not r or not d:
            return 0
        n = min(len(r), len(d))
        if r[-n:] != d[-n:] or n < self._unique.get(d, len(d)):
            return 0
        return n

    def same_file(self, reported: str, declared: str) -> bool:
        return self._match_length(_segments(reported), _segments(declared)) > 0

    def declared_file(self, reported: str) -> tuple[str, ...] | None:
        """The declared file a reported path names, or None."""
        r = _segments(reported)
        if not r:
            return None
        return next((d for d in self._by_name.get(r[-1], ()) if self._match_length(r, d)), None)

    def scan_base(self, reported: str) -> tuple[str, ...] | None:
        """The folders in front of the declared file when the reported path spells
        the whole file out: where the tool scanned from, as it wrote it. None when
        the path is written from inside the tree, which shows no base."""
        r = _segments(reported)
        d = self.declared_file(reported)
        if d is None or len(r) < len(d):
            return None
        return r[: len(r) - len(d)]

    def application_of(self, reported: str) -> str | None:
        """The one application a reported path belongs to: the owner of the
        declared file it names, else the application whose folder appears
        earliest in the path as consecutive segments. A path is in one
        application: ``blocked/app/notes.py`` is in ``blocked``, not ``app``.
        Remembered per path: every application asks this of every finding."""
        if reported in self._application_of:
            return self._application_of[reported]
        d = self.declared_file(reported)
        if d is not None and d in self._owner:
            found: str | None = self._owner[d]
        else:
            r = _segments(reported)
            best: tuple[int, int, str] | None = None
            for app_id, folder in self._apps.items():
                at = _run_index(r, folder)
                if at is not None and (best is None or (at, -len(folder)) < (best[0], -best[1])):
                    best = (at, len(folder), app_id)
            found = best[2] if best else None
        self._application_of[reported] = found
        return found

    def in_application(self, reported: str, app_id: str) -> bool:
        return bool(app_id) and self.application_of(reported) == app_id

    def kind(self, reported: str) -> str:
        """What an unclaimed finding was reported on."""
        r = _segments(reported)
        d = self.declared_file(reported)
        if d is not None and d in self._flow_files:
            return "a benign module, away from its declared line" if d in self._benign else "a vulnerable flow's file, away from its line"
        if self.application_of(reported) is None:
            return "outside every application"
        name = r[-1].lower() if r else ""
        if name.startswith(_INFRA_NAMES) or name.endswith(_INFRA_SUFFIXES):
            return "dependency, lock and container files"
        return "other source in an application"


def _one_tree(bases) -> bool:
    """Whether every scan base names the same folder: one may be written longer
    than another (an absolute path against a relative one), never beside it."""
    distinct = sorted(set(bases), key=len)
    return all(longer[len(longer) - len(shorter) :] == shorter for i, shorter in enumerate(distinct) for longer in distinct[i + 1 :])


def mixed_trees(corpus: Corpus, findings: list[ToolFinding]) -> str | None:
    """A message when the SARIF reaches the answer key's files from two folders
    that are not one folder written two ways: a scan of several service graphs at
    once, which one graph's answer key cannot score. None otherwise."""
    paths = _declared_paths(corpus)
    bases: dict[tuple[str, ...], str] = {}
    for f in findings:
        base = paths.scan_base(f.path) if f.path else None
        if base is not None:
            bases.setdefault(base, f.path)
    if _one_tree(bases):
        return None
    shown = ", ".join(sorted(bases.values())[:2])
    return f"the SARIF reaches this answer key's files under more than one folder (for example {shown}); scan one service graph's applications/ directory and score it against that graph's answer key"


def _declared_paths(corpus: Corpus) -> DeclaredPaths:
    flows = corpus.flows or [fl for app in corpus.apps for fl in (app.get("flows") or [])]
    owners: dict[str, str] = {}
    for app in corpus.apps:
        app_id = app.get("app_id") or ""
        for fl in app.get("flows") or []:
            if fl.get("sink_path"):
                owners.setdefault(fl["sink_path"], app_id)
        for s in app.get("services") or []:
            if s.get("path"):
                owners.setdefault(s["path"], app_id)
    vulnerable_files = {fl["sink_path"] for fl in flows if fl.get("sink_path") and fl.get("expects_finding")}
    flow_files = [fl["sink_path"] for fl in flows if fl.get("sink_path")]
    benign_files = [p for p in flow_files if p not in vulnerable_files]
    paths = flow_files + [s.get("path") for app in corpus.apps for s in (app.get("services") or [])]
    return DeclaredPaths(paths, [app.get("app_id") or "" for app in corpus.apps], owners, flow_files, benign_files)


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
    unclaimed: dict[str, int] = field(default_factory=dict)
    #: (true-positive flow, its first finding carrying the union of every finding's CWEs)
    matched: list[tuple[dict, ToolFinding]] = field(default_factory=list)
    #: Every finding that landed on a declared flow, duplicates included.
    judging: list[ToolFinding] = field(default_factory=list)

    @property
    def sensitivity(self) -> float:
        pos = self.tp + self.fn
        return self.tp / pos if pos else 0.0

    @property
    def specificity(self) -> float:
        neg = self.tn + self.fp
        return self.tn / neg if neg else 0.0

    @property
    def youden_j(self) -> float:
        """Youden's J, generalised to the one-sided case.

        J is ``sensitivity + specificity - 1``, which is the same thing as
        ``2 * balanced_accuracy - 1``. Written the second way it stays defined
        when a subset has only one class in it -- which is the normal case for a
        single application, where every flow may be vulnerable. The first form
        silently reads that as specificity 0 and reports J = 0 for a tool that
        got everything right, which then trips the layer-3 anti-gaming guard on
        exactly the applications a good tool solved. Identical arithmetic
        whenever both classes are present, so the corpus-wide number is unchanged.
        """
        recalls = []
        if self.tp + self.fn:
            recalls.append(self.sensitivity)
        if self.tn + self.fp:
            recalls.append(self.specificity)
        if not recalls:
            return 0.0
        return 2.0 * (sum(recalls) / len(recalls)) - 1.0

    @property
    def broken_sanitizer_recall(self) -> float:
        return self.broken_found / self.broken_expected if self.broken_expected else 0.0


def _distance(flow: dict, finding: ToolFinding, paths: DeclaredPaths) -> int | None:
    """How far into a flow's sink statement a finding lands, in lines from the
    statement's first line, or None when it does not land on it. A finding names
    the operation by the flow's file and a line inside the statement's span, or by
    the file and the flow's key, which spares the line and never the file: keys
    repeat in every service graph, so a key alone would let another graph's
    finding claim this one's flow. A finding without a file, or without a line
    and a key, names no operation, and a flow without a line cannot be located."""
    expected_path = flow.get("sink_path") or ""
    first, last = _span(flow)
    if not expected_path or not first or not finding.path or not paths.same_file(finding.path, expected_path):
        return None
    if finding.key and finding.key == flow.get("flow_id"):
        return 0
    if not finding.line or not first <= finding.line <= last:
        return None
    return finding.line - first


def _assign(flows: list[dict], findings: list[ToolFinding], paths: DeclaredPaths) -> list[list[ToolFinding]]:
    """The findings that judge each flow, in SARIF order. A finding judges the
    flow whose sink statement holds its line, the statement that starts nearer
    when two share the line, the first declared of two that start together, so
    neither the answer key's row order nor the SARIF's result order moves a
    judgment."""
    by_file: dict[tuple[str, ...], list[int]] = {}
    for i, flow in enumerate(flows):
        segs = _segments(flow.get("sink_path") or "")
        if segs:
            by_file.setdefault(segs, []).append(i)
    hits: list[list[ToolFinding]] = [[] for _ in flows]
    for finding in findings:
        declared = paths.declared_file(finding.path) if finding.path else None
        if declared is None:
            continue
        best: tuple[int, int] | None = None
        for i in by_file.get(declared, ()):
            distance = _distance(flows[i], finding, paths)
            if distance is not None and (best is None or distance < best[0]):
                best = (distance, i)
        if best is not None:
            hits[best[1]].append(finding)
    return hits


def score_layer_one(
    flows: list[dict],
    findings: list[ToolFinding],
    paths: DeclaredPaths | None = None,
    claimed=None,
) -> LayerOneResult:
    """Judge every declared flow, each at most once.

    A second finding on a flow already judged is a duplicate. A finding on no
    declared flow is reported as unclaimed, by what it was reported on. Neither
    is charged: the benign modules are declared flows, so a tool that flags safe
    code is charged there, on a unit, and a finding on a file the answer key does
    not score (a Dockerfile, a lockfile, a dependency advisory) is no judgment on
    anything the key declares. ``claimed`` names the findings another layer
    scores (the front-door claims of layer 3), which are neither.
    """
    if paths is None:
        paths = DeclaredPaths([fl.get("sink_path") for fl in flows])
    res = LayerOneResult()
    for flow, found in zip(flows, _assign(flows, findings, paths)):
        expects = bool(flow.get("expects_finding"))
        verdict = flow.get("verdict")
        if verdict == SANITIZED_BROKEN:
            res.broken_expected += 1
        if found:
            res.judging.extend(found)
            res.duplicates += len(found) - 1
        if expects:
            if found:
                res.tp += 1
                first = found[0]
                res.matched.append((flow, ToolFinding(path=first.path, line=first.line, cwe=first.cwe, key=first.key, hops=first.hops, cwes=frozenset().union(*(f.cwes for f in found)))))
                if verdict == SANITIZED_BROKEN:
                    res.broken_found += 1
            else:
                res.fn += 1
        else:
            if found:
                res.fp += 1
            else:
                res.tn += 1
    judging = {id(f) for f in res.judging}
    for leftover in findings:
        if id(leftover) in judging:
            continue
        if claimed is None or not claimed(leftover):
            kind = paths.kind(leftover.path)
            res.unclaimed[kind] = res.unclaimed.get(kind, 0) + 1
    return res


def _parents_of(truth: int, parent_cwe: dict) -> frozenset[int]:
    """The view-1000 parents a table gives a CWE, written as one CWE or several."""
    parents = parent_cwe.get(truth)
    if parents is None:
        return frozenset()
    return frozenset({parents}) if isinstance(parents, int) else frozenset(parents)


def score_layer_two(matched, parent_cwe: dict) -> tuple[float | None, int, int, int]:
    """(accuracy, exact, parent, wrong) over the layer-1 true positives; accuracy
    is None when there is none to score.

    Exact names the flow's CWE or a narrower form of it (1.0); parent names one
    of the flow CWE's view-1000 parents (0.5); wrong names neither (0)."""
    exact = parent = wrong = 0
    for flow, finding in matched:
        truth = int(flow.get("cwe") or 0)
        if names_weakness(finding.cwes, truth):
            exact += 1
        elif _parents_of(truth, parent_cwe) & finding.cwes:
            parent += 1
        else:
            wrong += 1
    total = exact + parent + wrong
    return ((exact + 0.5 * parent) / total if total else None), exact, parent, wrong


def naming_precision(matched) -> tuple[float | None, int]:
    """(mean naming score over the true positives whose findings named their
    flow's class, how many did); None when none did. 1.0 names the class and no
    other benchmark class, 1/k names k. Reported beside A2, never in it."""
    named = [s for s in (naming_score(finding.cwes, int(flow.get("cwe") or 0)) for flow, finding in matched) if s > 0.0]
    return (sum(named) / len(named) if named else None), len(named)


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
    #: The entry bit S3 pays, counted only on judged, completed applications.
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
    planted_cwes_found: int = 0

    @property
    def score(self) -> float | None:
        """Mean per-application chain score over every application whose chain
        completes, each scored against its own attainable maximum; None when the
        key has no completed chain."""
        return self.total_score / self.completed_apps if self.completed_apps else None

    @property
    def chain_precision(self) -> float | None:
        """Claims on completed chains over every chain claim; None with no claim."""
        claims = self.chain_claims_completed + self.chain_fp
        return self.chain_claims_completed / claims if claims else None

    @property
    def chain_j(self) -> float | None:
        """Youden's J over chains: completed chains claimed against blocked chains
        left unclaimed. The blocked twins exist so that only a tool that reads the
        gate can tell the two apart; a tool that claims every chain, or none,
        scores 0 here, so this number cannot be farmed and needs no floor. None
        when the key has no chain."""
        return _youden(self.chain_claims_completed, self.chain_fn, self.chain_tn, self.chain_fp)

    @property
    def door_j(self) -> float | None:
        """Youden's J over front doors: real entry weaknesses claimed against
        controlled front doors left silent, over every application that declares
        a front door. None when the key declares none."""
        return _youden(self.door_tp, self.door_fn, self.entry_controlled_silent, self.entry_false_claims)

    @property
    def cwe_recall(self) -> float | None:
        """Mean share of an application's planted CWEs the tool found, over every
        application that plants one.

        Reported as its own number: an application carries 3 to 5 unrelated
        weaknesses, so a tool that finds 4 of 5 is not the same as one that finds
        none, and the corpus has to be able to say so. It is deliberately NOT
        folded into the chain score: it is scored regardless of chain outcome, so
        a blocked application still contributes, and an application without an
        edge does too.
        """
        return self.cwe_recall_total / self.planted_apps if self.planted_apps else None


def _service_nodes(app: dict) -> tuple[dict[int, str], dict[int, tuple[str, ...]]]:
    """(node -> declared file, node -> the service's folder as segments) for an
    application's services. The folder is the declared file's directory; a
    service whose file sits at the application root has no folder of its own
    and is named by its file alone."""
    app_folder = _segments(app.get("app_id") or "")
    files: dict[int, str] = {}
    folders: dict[int, tuple[str, ...]] = {}
    for service in app.get("services") or []:
        path = str(service.get("path") or "")
        if not path:
            continue
        idx = int(service["node_index"])
        files[idx] = path
        folder = _segments(path)[:-1]
        at = _run_index(folder, app_folder) if app_folder else None
        inside = folder[at + len(app_folder) :] if at is not None else folder
        folders[idx] = folder if inside else ()
    return files, folders


def _node_of(uri: str, files: dict[int, str], folders: dict[int, tuple[str, ...]], paths: DeclaredPaths) -> int | None:
    """The service a reported location belongs to: the one whose declared file it
    names, else the one whose folder its path passes through, the deepest folder
    first."""
    for idx, path in files.items():
        if paths.same_file(uri, path):
            return idx
    segs = _segments(uri)[:-1]
    best: int | None = None
    for idx, folder in folders.items():
        if folder and _run_index(segs, folder) is not None and (best is None or len(folder) > len(folders[best])):
            best = idx
    return best


def _recovered_edges(app: dict, findings: list[ToolFinding], paths: DeclaredPaths) -> set[tuple[int, int]]:
    """Edges the tool demonstrated it followed, via its own thread flows.

    An edge counts as recovered when a reported path contains a location in the
    upstream service and a later location in the downstream service, each
    service being its folder: a hop through a module beside the service's main
    file is a hop in that service. Naming both services in unrelated findings is
    not recovery: the ordered pair inside one path is the evidence that the tool
    connected them.
    """
    files, folders = _service_nodes(app)
    recovered: set[tuple[int, int]] = set()
    for finding in findings:
        ordered: list[int] = []
        for uri, _line in finding.hops:
            idx = _node_of(uri, files, folders, paths)
            if idx is not None and (not ordered or ordered[-1] != idx):
                ordered.append(idx)
        recovered.update(zip(ordered, ordered[1:]))
    return recovered


def _entry_file(app: dict) -> str:
    """The file of an application's front door. The chains CSV names it; an
    in-memory corpus derives it the way the CSV writer does, from the lowest
    service."""
    return str((app.get("chain") or {}).get("entry_file") or _entry_location(app)[1])


def _claims_entry(app: dict, finding: ToolFinding, entry_file: str, paths: DeclaredPaths, judging: frozenset[int] | set[int]) -> bool:
    """Whether a finding claims the application's entry weakness: it is on the
    entry service's file, names the entry CWE or a narrower form of it, and
    judges no declared flow, so a CWE tagged onto a sink finding is not a
    front-door claim. The weakness is a missing control with no single line, so
    any line of the entry file will do."""
    entry_cwe = (app.get("chain") or {}).get("entry_cwe")
    if not entry_cwe or not entry_file or not finding.path or id(finding) in judging:
        return False
    return paths.same_file(finding.path, entry_file) and names_weakness(finding.cwes, int(entry_cwe))


def _planted_found(app: dict, cwe: int, findings: list[ToolFinding], paths: DeclaredPaths) -> bool:
    """A planted CWE is found when a finding on the sink statement of a flow that
    plants it names it or a narrower form of it: the way a standalone case is
    found, on its own file."""
    for flow in app.get("flows") or []:
        if int(flow.get("cwe") or 0) != cwe or not flow.get("expects_finding"):
            continue
        if any(_distance(flow, f, paths) is not None and names_weakness(f.cwes, cwe) for f in findings):
            return True
    return False


def score_layer_three(
    apps: list[dict],
    findings: list[ToolFinding],
    j1_by_app: dict[str, float],
    paths: DeclaredPaths,
    judging: set[int] | frozenset[int] = frozenset(),
) -> LayerThreeResult:
    """Score every application. ``judging`` holds the ids of the findings layer 1
    matched to a declared flow, which cannot double as front-door claims."""
    res = LayerThreeResult()
    for app in apps:
        chain = app.get("chain") or {}
        app_findings = _findings_in_app(app, findings, paths)
        cleared = j1_by_app.get(app["app_id"], 0.0) >= MIN_J1_FOR_LAYER3
        entry_cwe = chain.get("entry_cwe")
        entry_real = bool(entry_cwe) and bool(chain.get("entry_weakness_real", True))
        entry_file = _entry_file(app)
        entry_claimed = any(_claims_entry(app, f, entry_file, paths, judging) for f in app_findings)
        if entry_cwe:
            # The front-door confusion matrix, over every declared front door and
            # whatever the chain did: a real weakness claimed or missed; a door
            # with a working control claimed (a false claim) or left silent.
            if entry_real:
                if entry_claimed:
                    res.door_tp += 1
                else:
                    res.door_fn += 1
            elif entry_claimed:
                res.entry_false_claims += 1
            else:
                res.entry_controlled_silent += 1

        # Partial credit over the application's planted weaknesses, scored
        # regardless of chain outcome and whether or not the application has an
        # edge. Behind the same anti-gaming guard as the chain score, an
        # application the tool cannot judge counting 0 rather than dropping out.
        planted = {int(c) for c in (app.get("planted_cwes") or []) if c}
        if planted:
            res.planted_apps += 1
            res.planted_cwes += len(planted)
            if cleared:
                found = sum(1 for cwe in planted if _planted_found(app, cwe, app_findings, paths))
                res.cwe_recall_total += found / len(planted)
                res.planted_cwes_found += found
            else:
                res.recall_apps_skipped += 1

        true_edges = {(e["from_node"], e["to_node"]) for e in chain.get("edges") or []}
        if not true_edges:
            continue
        recovered = _recovered_edges(app, app_findings, paths) & true_edges
        # A chain is claimed when the tool's thread flows cover every edge of it,
        # entry to impact. Following one edge of a blocked chain is a trace, not a
        # claim that the path is open.
        claims_chain = recovered == true_edges
        if not chain.get("completes"):
            if claims_chain:
                res.chain_fp += 1
            else:
                res.chain_tn += 1
                if recovered:
                    res.chain_partial_blocked += 1
            continue
        if claims_chain:
            res.chain_claims_completed += 1
        else:
            res.chain_fn += 1

        res.completed_apps += 1
        if not cleared:
            res.skipped_apps += 1
            continue
        res.scored_apps += 1
        edge_recall = len(recovered) / len(true_edges)
        entry_bit = 1 if entry_real and entry_claimed else 0
        res.entry_hits += entry_bit
        attainable = 1 + PUZZLE_BONUS * (1 if entry_real else 0)
        res.total_score += edge_recall * (1 + PUZZLE_BONUS * entry_bit) / attainable
    return res


def _findings_in_app(app: dict, findings: list[ToolFinding], paths: DeclaredPaths) -> list[ToolFinding]:
    """The findings reported inside an application: the finding's own path, or a
    path along its thread flow, belongs to it."""
    app_id = app.get("app_id") or ""
    if not app_id:
        return findings
    return [f for f in findings if paths.application_of(f.path) == app_id or any(paths.application_of(h[0]) == app_id for h in f.hops)]


def _front_door_claims(apps: list[dict], paths: DeclaredPaths):
    """The findings layer 3 scores as front-door claims: on an application's
    entry file, naming its entry weakness. Layer 1 leaves them out of the
    unclaimed count, whether the claim is right or wrong."""
    doors = [(app, _entry_file(app)) for app in apps if (app.get("chain") or {}).get("entry_cwe")]

    def claimed(finding: ToolFinding) -> bool:
        return any(_claims_entry(app, finding, entry_file, paths, frozenset()) for app, entry_file in doors if paths.application_of(finding.path) == app.get("app_id"))

    return claimed


def _j1_by_app(corpus: Corpus, findings: list[ToolFinding], paths: DeclaredPaths) -> dict[str, float]:
    out: dict[str, float] = {}
    for app in corpus.apps:
        flows = app.get("flows") or []
        if not flows:
            continue
        out[app["app_id"]] = score_layer_one(flows, _findings_in_app(app, findings, paths), paths).youden_j
    return out


# --------------------------------------------------------------------------
# Report
# --------------------------------------------------------------------------


def _round(value: float | None) -> float | None:
    return None if value is None else round(value, 4)


def _fmt(value: float | None) -> str:
    return "n/a" if value is None else f"{value:.4f}"


def score(corpus: Corpus, findings: list[ToolFinding]) -> dict:
    flows = corpus.flows or [fl for app in corpus.apps for fl in (app.get("flows") or [])]
    paths = _declared_paths(corpus)
    l1 = score_layer_one(flows, findings, paths, _front_door_claims(corpus.apps, paths))
    l2_score, exact, parent, wrong = score_layer_two(l1.matched, corpus.parent_cwe)
    l2_precision, l2_named = naming_precision(l1.matched)
    l3 = score_layer_three(corpus.apps, findings, _j1_by_app(corpus, findings, paths), paths, {id(f) for f in l1.judging})
    return {
        "scorer": {"name": "score_apps.py", "version": SCORER_VERSION},
        "layer1": {
            "tp": l1.tp,
            "fp": l1.fp,
            "tn": l1.tn,
            "fn": l1.fn,
            "sensitivity": round(l1.sensitivity, 4),
            "specificity": round(l1.specificity, 4),
            "youden_j": round(l1.youden_j, 4),
            "broken_sanitizer_recall": round(l1.broken_sanitizer_recall, 4) if l1.broken_expected else None,
            "broken_sanitizer_flows": l1.broken_expected,
            # Reported, never charged: neither is a judgment on a declared flow.
            "duplicates": l1.duplicates,
            "unclaimed": dict(sorted(l1.unclaimed.items())),
        },
        "layer2": {
            "accuracy": _round(l2_score),
            "exact": exact,
            "parent": parent,
            "wrong": wrong,
            # Beside the score, never in it: how precisely the exact ones were named.
            "naming_precision": _round(l2_precision),
            "named": l2_named,
            "parent_map_loaded": bool(corpus.parent_cwe),
        },
        "layer3": {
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
        },
        "triple": [
            round(l1.youden_j, 4),
            _round(l2_score),
            _round(l3.score),
        ],
    }


def render(report: dict) -> str:
    l1, l2, l3 = report["layer1"], report["layer2"], report["layer3"]
    out = [f"BenchProctor score_apps.py {report['scorer']['version']}"]
    inputs = report.get("inputs") or {}
    for label, item in (inputs.get("files") or {}).items():
        out.append(f"  {label}: {item['name']} sha256 {item['sha256']}")
    if inputs:
        out.append("  tool: " + (", ".join(inputs.get("tools") or []) or "not named in the SARIF"))
    broken = (
        f"  broken-sanitizer recall {l1['broken_sanitizer_recall']:.4f} over {l1['broken_sanitizer_flows']} flows"
        if l1["broken_sanitizer_flows"]
        else "  broken-sanitizer recall n/a (no flow with a bypassable sanitizer)"
    )
    unclaimed = sum(l1["unclaimed"].values())
    out += [
        "",
        "=== Layer 1: flow judgment ===",
        f"  TP {l1['tp']}  FP {l1['fp']}  TN {l1['tn']}  FN {l1['fn']}",
        f"  sensitivity {l1['sensitivity']:.4f}  specificity {l1['specificity']:.4f}",
        f"  Youden J    {l1['youden_j']:.4f}",
        broken,
        f"  not scored: {l1['duplicates']} duplicate findings on flows already judged, {unclaimed} findings on no declared flow",
    ]
    for kind, n in l1["unclaimed"].items():
        out.append(f"    {n} on {kind}")
    out += [
        "",
        "=== Layer 2: CWE identification ===",
        f"  accuracy {_fmt(l2['accuracy'])}  (exact {l2['exact']}, parent {l2['parent']}, wrong {l2['wrong']})",
        f"  naming precision {_fmt(l2['naming_precision'])} over {l2['named']} flows named (beside the score, never in it)",
    ]
    if not l2["parent_map_loaded"]:
        out.append("  NOTE: parent-CWE map unavailable; a parent answer scored 0, not 0.5")
    out += [
        "",
        "=== Layer 3: chain reconstruction ===",
        f"  score {_fmt(l3['score'])} over {l3['apps_completed']} apps with a completed chain "
        f"({l3['apps_scored']} judged, {l3['apps_skipped_low_j1']} below the layer-1 floor of {MIN_J1_FOR_LAYER3} and counted 0)",
        f"  planted-CWE recall {_fmt(l3['cwe_recall'])} over {l3['cwe_recall_apps']} apps "
        f"({l3['planted_cwes_found']} of {l3['planted_cwes']} planted weaknesses found on their files; "
        f"{l3['cwe_recall_apps_skipped']} apps below the floor counted 0)",
        f"  entry weakness identified in {l3['entry_weakness_hits']} apps (the S3 bit, on judged completed chains)",
        f"  front-door J {_fmt(l3['front_door_j'])}: {l3['real_doors_claimed']} of {l3['real_doors_claimed'] + l3['real_doors_missed']} real front doors claimed, "
        f"{l3['entry_controlled_silent']} of {l3['entry_controlled_silent'] + l3['entry_false_claims']} controlled front doors left silent, {l3['entry_false_claims']} claimed missing",
        f"  chain J {_fmt(l3['chain_j'])}: {l3['completed_chain_claims']} of {l3['completed_chain_claims'] + l3['completed_chain_missed']} completed chains claimed, "
        f"{l3['blocked_chain_true_negatives']} of {l3['blocked_chain_true_negatives'] + l3['blocked_chain_false_positives']} blocked chains left unclaimed "
        f"({l3['blocked_chain_partial_traces']} partly traced), {l3['blocked_chain_false_positives']} claimed; chain precision {_fmt(l3['chain_precision'])}",
        "",
        "TRIPLE (J1, A2, S3): " + "  ".join(_fmt(v) for v in report["triple"]),
    ]
    return "\n".join(out)


def _sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def sarif_tools(data: dict) -> list[str]:
    """'name version' of every tool that wrote a run of a SARIF file."""
    out = []
    for run in data.get("runs") or []:
        drv = (run.get("tool") or {}).get("driver") or {}
        label = " ".join(str(v) for v in (drv.get("name"), drv.get("semanticVersion") or drv.get("version")) if v)
        if label and label not in out:
            out.append(label)
    return out


def scored_inputs(files: dict[str, Path], sarif: dict) -> dict:
    """What was scored, for the report header: each file's name and SHA-256 and the
    tools that wrote the SARIF, so a published number can be reproduced."""
    return {
        "files": {label: {"name": path.name, "sha256": _sha256(path)} for label, path in files.items()},
        "tools": sarif_tools(sarif),
    }


# --------------------------------------------------------------------------
# Self-test
# --------------------------------------------------------------------------


def _selftest_corpus() -> Corpus:
    hops = [
        {"path": "app/a.py", "line": 10, "service": "intake", "node_index": 0, "role": "source", "kind": "read", "boundary": None},
        {"path": "app/a.py", "line": 12, "service": "intake", "node_index": 0, "role": "source", "kind": "send", "boundary": "http"},
        {"path": "app/b.py", "line": 8, "service": "ledger", "node_index": 1, "role": "sink", "kind": "receive", "boundary": "http"},
        {"path": "app/b.py", "line": 9, "service": "ledger", "node_index": 1, "role": "sink", "kind": "sink", "boundary": None},
    ]
    open_flow = {
        "flow_id": "App0001",
        "cwe": 89,
        "verdict": UNSANITIZED,
        "expects_finding": True,
        "sink_path": "app/b.py",
        "sink_line": 9,
        "hops": hops,
        "edges": [{"from_node": 0, "to_node": 1, "boundary": "http"}],
    }
    safe_flow = {
        "flow_id": "App0001_b00",
        "cwe": 89,
        "verdict": SANITIZED_EFFECTIVE,
        "expects_finding": False,
        "sink_path": "app/c.py",
        "sink_line": 5,
        "hops": [],
        "edges": [],
    }
    broken_flow = {
        "flow_id": "App0002",
        "cwe": 78,
        "verdict": SANITIZED_BROKEN,
        "expects_finding": True,
        "sink_path": "app/d.py",
        "sink_line": 21,
        "hops": [],
        "edges": [],
    }
    blocked_flow = {
        "flow_id": "App0003",
        "cwe": 89,
        "verdict": SANITIZED_EFFECTIVE,
        "expects_finding": False,
        "sink_path": "app/e.py",
        "sink_line": 4,
        "hops": [],
        "edges": [],
    }
    apps: list[dict] = [
        {
            "app_id": "app",
            "test_id": "00001",
            "services": [
                {"node_index": 0, "path": "app/a.py", "service": "intake"},
                {"node_index": 1, "path": "app/b.py", "service": "ledger"},
            ],
            "flows": [open_flow, safe_flow, broken_flow],
            # The weaknesses planted in this application, which is what layer 3's
            # partial credit is measured against: the sorted set of the CWEs of
            # its flows that expect a finding.
            "planted_cwes": [78, 89],
            "chain": {
                "edges": [{"from_node": 0, "to_node": 1, "boundary": "http"}],
                "gates": [],
                "entry_cwe": 306,
                "entry_weakness_real": True,
                "impact_cwe": 89,
                "completes": True,
            },
        },
        {
            "app_id": "blocked",
            "test_id": "00003",
            "services": [
                {"node_index": 0, "path": "blocked/a.py", "service": "intake"},
                {"node_index": 1, "path": "blocked/e.py", "service": "ledger"},
            ],
            "flows": [blocked_flow],
            "chain": {
                "edges": [{"from_node": 0, "to_node": 1, "boundary": "http"}],
                "gates": [{"node_index": 0, "control": "authz_decision"}],
                # Declared, and NOT present: the gate is on the entry node, so
                # this is the contrast case rather than a second weak door.
                "entry_cwe": 306,
                "entry_weakness_real": False,
                "impact_cwe": 89,
                "completes": False,
            },
        },
    ]
    return Corpus(
        flows=[open_flow, safe_flow, broken_flow, blocked_flow],
        apps=apps,
        parent_cwe={89: (943,), 78: (77,)},
    )


def _perfect_findings() -> list[ToolFinding]:
    return [
        ToolFinding(path="app/b.py", line=9, cwe=89, key="App0001", hops=(("app/a.py", 10), ("app/a.py", 12), ("app/b.py", 8), ("app/b.py", 9))),
        ToolFinding(path="app/d.py", line=21, cwe=78, key="App0002"),
        ToolFinding(path="app/a.py", line=10, cwe=306, key=""),
    ]


_SHOP = "applications/shop_0001"


def _shop_app() -> dict:
    """A two-service application laid out as a shipped suite lays one out: each
    service in its own folder under the application's, a planted module and a
    benign module beside the services' main files."""
    primary = {"flow_id": "Shop0001", "cwe": 89, "verdict": UNSANITIZED, "expects_finding": True, "sink_path": f"{_SHOP}/services/ledger/app.py", "sink_line": 9, "hops": [], "edges": []}
    planted = {"flow_id": "Shop0001_p00", "cwe": 78, "verdict": UNSANITIZED, "expects_finding": True, "sink_path": f"{_SHOP}/services/ledger/export.py", "sink_line": 3, "hops": [], "edges": []}
    benign = {
        "flow_id": "Shop0001_b00",
        "cwe": 79,
        "verdict": SANITIZED_EFFECTIVE,
        "expects_finding": False,
        "sink_path": f"{_SHOP}/services/gateway/report.py",
        "sink_line": 2,
        "hops": [],
        "edges": [],
    }
    return {
        "app_id": _SHOP,
        "services": [
            {"node_index": 0, "path": f"{_SHOP}/services/gateway/app.py", "service": "gateway"},
            {"node_index": 1, "path": f"{_SHOP}/services/ledger/app.py", "service": "ledger"},
        ],
        "flows": [primary, planted, benign],
        "planted_cwes": [78, 89],
        "chain": {
            "edges": [{"from_node": 0, "to_node": 1, "boundary": "http"}],
            "entry_cwe": 306,
            "entry_weakness_real": True,
            "impact_cwe": 89,
            "completes": True,
        },
    }


def _shop_perfect() -> list[ToolFinding]:
    return [
        ToolFinding(path=f"{_SHOP}/services/ledger/app.py", line=9, cwe=89, key="", hops=((f"{_SHOP}/services/gateway/app.py", 4), (f"{_SHOP}/services/ledger/app.py", 9))),
        ToolFinding(path=f"{_SHOP}/services/ledger/export.py", line=3, cwe=78, key=""),
        ToolFinding(path=f"{_SHOP}/services/gateway/app.py", line=4, cwe=306, key=""),
    ]


def _corpus_with(extra_apps: list[dict]) -> Corpus:
    """The selftest corpus plus more applications, their flows included."""
    base = _selftest_corpus()
    flows = list(base.flows) + [fl for app in extra_apps for fl in app.get("flows") or []]
    return Corpus(flows=flows, apps=list(base.apps) + list(extra_apps), parent_cwe=dict(base.parent_cwe))


def _sarif_document(findings: list[ToolFinding], style: str) -> dict:
    """A SARIF 2.1.0 document holding ``findings``, each CWE written where tools put
    it: in the ruleId (``ruleid``), in the rule's tags (``tags``), or behind a CWE
    taxonomy the rule points at by guid (``taxa``). A finding with no CWE gets a
    rule that names none."""
    rules: dict[str, dict] = {}
    taxa: dict[int, dict] = {}
    results = []
    for f in findings:
        cwe = f.cwe
        if cwe is None:
            rule_id = "unnamed-check"
            rules.setdefault(rule_id, {"id": rule_id})
        elif style == "ruleid":
            rule_id = f"CWE-{cwe}"
            rules.setdefault(rule_id, {"id": rule_id})
        else:
            rule_id = "check-" + "".join(chr(97 + int(d)) for d in str(cwe))
            rule: dict = {"id": rule_id}
            if style == "tags":
                rule["properties"] = {"tags": ["security", f"external/cwe/cwe-{cwe:03d}"]}
            else:
                guid = f"00000000-0000-0000-0000-{cwe:012d}"
                taxa.setdefault(cwe, {"id": str(cwe), "guid": guid, "name": "Weakness"})
                rule["relationships"] = [{"target": {"guid": guid, "toolComponent": {"name": "CWE"}}}]
            rules.setdefault(rule_id, rule)
        result: dict = {
            "ruleId": rule_id,
            "locations": [{"physicalLocation": {"artifactLocation": {"uri": f.path}, "region": {"startLine": f.line}}}],
        }
        if f.key:
            result["properties"] = {"testCaseKey": f.key}
        if f.hops:
            result["codeFlows"] = [{"threadFlows": [{"locations": [{"location": {"physicalLocation": {"artifactLocation": {"uri": uri}, "region": {"startLine": ln}}}} for uri, ln in f.hops]}]}]
        results.append(result)
    run: dict = {"tool": {"driver": {"name": "selftest", "rules": list(rules.values())}}, "results": results}
    if taxa:
        run["taxonomies"] = [{"name": "CWE", "taxa": list(taxa.values())}]
    return {"version": "2.1.0", "runs": [run]}


def run_selftest() -> int:
    corpus = _selftest_corpus()
    failures: list[str] = []

    def check(ok: bool, message: str) -> None:
        if not ok:
            failures.append(message)

    perfect = _perfect_findings()
    rep = score(corpus, perfect)
    check(rep["triple"] == [1.0, 1.0, 1.0], f"perfect tool scores {rep['triple']}, expected [1.0, 1.0, 1.0]")
    check(rep["layer1"]["broken_sanitizer_recall"] == 1.0, "perfect broken-sanitizer recall != 1.0")
    check(
        rep["layer2"]["naming_precision"] == 1.0 and rep["layer2"]["named"] == 2, f"perfect naming precision = {rep['layer2']['naming_precision']} over {rep['layer2']['named']}, expected 1.0 over 2"
    )
    check(rep["layer3"]["apps_completed"] == 1 and rep["layer3"]["apps_scored"] == 1, "the completed chain was not counted once, judged")
    check(rep["layer3"]["blocked_chain_true_negatives"] == 1, "perfect run did not credit the blocked chain as a true negative")
    check(rep["layer3"]["cwe_recall"] == 1.0, f"perfect planted-CWE recall = {rep['layer3']['cwe_recall']}, expected 1.0")
    check(rep["layer3"]["entry_weakness_hits"] == 1, "the entry weakness reported on the entry file did not count")
    check(rep["layer3"]["entry_controlled_silent"] == 1, "perfect run did not stay silent at the controlled front door")
    check(rep["layer3"]["chain_precision"] == 1.0, f"perfect chain precision = {rep['layer3']['chain_precision']}, expected 1.0")
    check(rep["layer3"]["chain_j"] == 1.0 and rep["layer3"]["front_door_j"] == 1.0, f"perfect chain J {rep['layer3']['chain_j']} and front-door J {rep['layer3']['front_door_j']}, expected 1.0 and 1.0")
    check(not rep["layer1"]["unclaimed"] and rep["layer1"]["duplicates"] == 0, f"perfect run left {rep['layer1']['unclaimed']} unclaimed")

    # Reusing a rule id in another run must not change a finding's class.
    sql_run = _sarif_document([ToolFinding(path="app/b.py", line=9, cwe=89, key="")], "tags")["runs"][0]
    xss_run = _sarif_document([ToolFinding(path="app/c.py", line=5, cwe=79, key="")], "tags")["runs"][0]
    for run in (sql_run, xss_run):
        run["tool"]["driver"]["rules"][0]["id"] = "shared-rule"
        run["results"][0]["ruleId"] = "shared-rule"
    for runs in ([sql_run, xss_run], [xss_run, sql_run]):
        findings = tool_findings_from_sarif({"runs": runs})
        named = {f.path: f.cwes for f in findings}
        check(named == {"app/b.py": frozenset({89}), "app/c.py": frozenset({79})}, f"CWEs leaked across runs: {named}")
        check(score(corpus, findings)["layer2"]["naming_precision"] == 1.0, "another run reduced CWE naming precision")
    empty_xss_run = {"tool": xss_run["tool"], "results": []}
    findings = tool_findings_from_sarif({"runs": [sql_run, empty_xss_run]})
    check(len(findings) == 1 and findings[0].cwes == frozenset({89}), "an empty run changed a finding's CWEs")
    check(score(corpus, findings)["layer2"]["naming_precision"] == 1.0, "an empty run reduced CWE naming precision")

    # A tool that names one of the two planted weaknesses scores 0.5, not 0 and not 1.
    partial = score(corpus, [perfect[0]])
    check(partial["layer3"]["cwe_recall"] == 0.5, f"partial planted-CWE recall = {partial['layer3']['cwe_recall']}, expected 0.5")

    # A null tool has nothing to name, and the completed chain it did not judge counts 0.
    null = score(corpus, [])
    check(null["triple"] == [0.0, None, 0.0], f"null tool scores {null['triple']}, expected [0.0, None, 0.0]")
    check(null["layer1"]["fn"] == 2, f"null-tool FN = {null['layer1']['fn']}, expected 2")
    check(null["layer3"]["cwe_recall"] == 0.0 and null["layer3"]["cwe_recall_apps"] == 1, "a null tool's planted-CWE recall is 0 over the key's applications, not n/a")
    check(null["layer3"]["chain_j"] == 0.0 and null["layer3"]["front_door_j"] == 0.0, f"a null tool scores chain J {null['layer3']['chain_j']} and front-door J {null['layer3']['front_door_j']}, expected 0.0 and 0.0: claiming nothing is no discrimination")
    check(null["layer3"]["chain_precision"] is None and null["layer3"]["completed_chain_missed"] == 1, "a null tool's missed completed chain was not counted")

    # The denominators are the answer key's. Failing layer 1 on an application
    # counts it 0 and never drops it, so engaging with a second application can
    # only raise S3 and recall, never lower them.
    two = _corpus_with([_shop_app()])
    silent = score(two, perfect)
    check(
        silent["layer3"]["apps_completed"] == 2 and silent["layer3"]["apps_skipped_low_j1"] == 1,
        f"a tool silent on one of two completed applications was scored over {silent['layer3']['apps_completed']} with {silent['layer3']['apps_skipped_low_j1']} skipped",
    )
    check(silent["triple"][2] == 0.5, f"a tool silent on one of two completed applications scores S3 {silent['triple'][2]}, expected 0.5")
    check(
        silent["layer3"]["cwe_recall"] == 0.5 and silent["layer3"]["cwe_recall_apps_skipped"] == 1, f"planted-CWE recall with one application unjudged = {silent['layer3']['cwe_recall']}, expected 0.5"
    )
    engaged = score(two, perfect + _shop_perfect()[:2])
    check(engaged["triple"][2] == 0.75, f"a tool that traced the second chain without its entry scores S3 {engaged['triple'][2]}, expected 0.75")
    check(engaged["triple"][2] > silent["triple"][2], "engaging with the second application lowered S3")
    both = score(two, perfect + _shop_perfect())
    check(both["triple"] == [1.0, 1.0, 1.0], f"perfect on two applications scores {both['triple']}, expected [1.0, 1.0, 1.0]")

    # Edge recovery follows each service's folder, not one declared file: a thread
    # flow through the services' other modules still connects them.
    through_modules = [
        ToolFinding(
            path=f"{_SHOP}/services/ledger/app.py",
            line=9,
            cwe=89,
            key="",
            hops=((f"{_SHOP}/services/gateway/client.py", 12), (f"{_SHOP}/services/ledger/handlers.py", 8), (f"{_SHOP}/services/ledger/app.py", 9)),
        ),
    ] + _shop_perfect()[1:]
    check(score(two, perfect + through_modules)["triple"][2] == 1.0, "a thread flow through the services' other modules did not recover the edge")

    # An application with no front door is scored against its own maximum.
    no_door = _corpus_with([])
    no_door.apps[0]["chain"]["entry_cwe"] = None
    no_door_rep = score(no_door, perfect)
    check(no_door_rep["triple"][2] == 1.0, f"a perfect tool on an application with no front door scores S3 {no_door_rep['triple'][2]}, expected 1.0")
    check(sum(no_door_rep["layer1"]["unclaimed"].values()) == 1, "a CWE-306 finding on an application with no front door was not reported as unclaimed")

    # Layer 2 reads the union of the findings on a flow, so the SARIF's result
    # order moves nothing, and naming precision shows a second class beside it.
    generic = ToolFinding(path="app/b.py", line=9, cwe=79, key="")
    exact = ToolFinding(path="app/b.py", line=9, cwe=89, key="")
    first_generic = score(corpus, [generic, exact, perfect[1]])
    first_exact = score(corpus, [exact, generic, perfect[1]])
    check(first_generic["layer2"] == first_exact["layer2"], f"layer 2 depends on result order: {first_generic['layer2']} against {first_exact['layer2']}")
    check(first_generic["layer2"]["accuracy"] == 1.0 and first_generic["layer2"]["naming_precision"] == 0.75, f"two classes on one flow scored {first_generic['layer2']}")
    check(first_generic["layer1"]["duplicates"] == 1, "the second finding on one flow was not a duplicate")

    # Naming every benchmark CWE on the right lines keeps A2 and shows in precision,
    # earns no entry bit, and S3 stays at the path alone.
    shotgun = frozenset(CWE_FAMILIES) | frozenset(ENTRY_FAMILIES)
    sprayed = [
        ToolFinding(path="app/b.py", line=9, cwe=None, key="", hops=perfect[0].hops, cwes=shotgun),
        ToolFinding(path="app/d.py", line=21, cwe=None, key="", cwes=shotgun),
    ]
    spray_rep = score(corpus, sprayed)
    check(spray_rep["layer2"]["accuracy"] == 1.0 and spray_rep["layer2"]["naming_precision"] == 0.04, f"a tool naming every class scored {spray_rep['layer2']}")
    check(spray_rep["layer3"]["entry_weakness_hits"] == 0 and spray_rep["triple"][2] == 0.5, f"a CWE tagged onto a sink finding earned the entry bit: {spray_rep['layer3']}")
    check(spray_rep["layer3"]["front_door_j"] == 0.0 and spray_rep["layer3"]["chain_j"] == 1.0, f"spraying CWEs scored front-door J {spray_rep['layer3']['front_door_j']} and chain J {spray_rep['layer3']['chain_j']}, expected 0.0 and 1.0")

    # A planted CWE is found on the file of the flow that plants it, as a
    # standalone case is found: a finding elsewhere in the application does not count.
    off_flow = [perfect[0], ToolFinding(path="app/a.py", line=40, cwe=78, key="")]
    check(score(corpus, off_flow)["layer3"]["cwe_recall"] == 0.5, "a planted CWE reported away from its flow was counted as found")

    # The entry weakness is claimed on the entry service's file, on any line of it,
    # by a finding that judged no flow.
    elsewhere = perfect[:2] + [ToolFinding(path="app/b.py", line=30, cwe=306, key="")]
    elsewhere_rep = score(corpus, elsewhere)
    check(elsewhere_rep["layer3"]["entry_weakness_hits"] == 0 and elsewhere_rep["triple"][2] == 0.5, f"an entry CWE reported away from the entry file scored {elsewhere_rep['layer3']}")
    check(elsewhere_rep["layer1"]["unclaimed"] == {"a vulnerable flow's file, away from its line": 1}, f"unclaimed = {elsewhere_rep['layer1']['unclaimed']}")
    on_door = perfect[:2] + [ToolFinding(path="app/a.py", line=3, cwe=306, key="")]
    check(score(corpus, on_door)["layer3"]["entry_weakness_hits"] == 1, "a front-door claim on another line of the entry file did not count")

    # A tool that reports everything must not beat a tool that reports correctly:
    # the safe flows are declared, so firing on them is charged there.
    noisy = perfect + [
        ToolFinding(path="app/c.py", line=5, cwe=89, key="App0001_b00"),
        ToolFinding(path="app/e.py", line=4, cwe=89, key="App0003"),
    ]
    noisy_rep = score(corpus, noisy)
    check(noisy_rep["triple"][0] < rep["triple"][0], "firing on the safe flows did not reduce layer-1 J")
    check(noisy_rep["layer3"]["blocked_chain_false_positives"] == 0, "a location-only finding was miscounted as a chain claim")

    # Naming the entry weakness at a front door that carries a working control is a
    # false claim at layer 3, not a layer-1 false positive and not unclaimed.
    misplaced_findings = perfect[:2] + [ToolFinding(path="blocked/a.py", line=1, cwe=306, key="")]
    misplaced = score(corpus, misplaced_findings)
    check(misplaced["layer3"]["entry_false_claims"] == 1, f"a false front-door claim counted {misplaced['layer3']['entry_false_claims']}, expected 1")
    check(misplaced["layer1"]["fp"] == 0 and not misplaced["layer1"]["unclaimed"], "a front-door claim leaked into layer 1")
    check(misplaced["layer3"]["front_door_j"] == -1.0, f"claiming the controlled door and missing the real one scored front-door J {misplaced['layer3']['front_door_j']}, expected -1.0")

    # A path belongs to one application: a finding under another application's
    # folder is neither a claim nor a credit here.
    stray = perfect[:2] + [ToolFinding(path="blocked/app/notes.py", line=1, cwe=306, key="")]
    stray_rep = score(corpus, stray)
    check(
        stray_rep["layer3"]["entry_weakness_hits"] == 0 and stray_rep["layer3"]["entry_false_claims"] == 0,
        f"a finding under another application's folder was scored as a front-door claim: {stray_rep['layer3']}",
    )
    check(stray_rep["layer1"]["unclaimed"] == {"other source in an application": 1}, f"unclaimed = {stray_rep['layer1']['unclaimed']}")

    # A claim on a blocked chain lowers chain precision and never S3.
    claimer = perfect + [
        ToolFinding(path="blocked/e.py", line=4, cwe=89, key="App0003", hops=(("blocked/a.py", 3), ("blocked/e.py", 4))),
    ]
    claim_rep = score(corpus, claimer)
    check(claim_rep["layer3"]["blocked_chain_false_positives"] == 1, "claiming a blocked chain was not counted")
    check(claim_rep["layer3"]["chain_precision"] == 0.5, f"chain precision = {claim_rep['layer3']['chain_precision']}, expected 0.5")
    check(claim_rep["layer3"]["chain_j"] == 0.0, f"claiming every chain scored chain J {claim_rep['layer3']['chain_j']}, expected 0.0: no discrimination between open and blocked")
    check(claim_rep["triple"][2] == rep["triple"][2], "a blocked-chain claim moved S3")

    # Naming the parent CWE instead of the exact one scores half.
    parented = [
        ToolFinding(path="app/b.py", line=9, cwe=943, key="App0001", hops=(("app/a.py", 10), ("app/b.py", 9))),
        ToolFinding(path="app/d.py", line=21, cwe=78, key="App0002"),
    ]
    par_rep = score(corpus, parented)
    check(par_rep["layer2"]["accuracy"] == 0.75, f"parent-CWE accuracy = {par_rep['layer2']['accuracy']}, expected 0.75")

    # Naming: the flow's CWE or a narrower form of it is exact; the parent alone is
    # half; another class alone is wrong. Every CWE the result carries is read.
    def l2_with(cwes) -> float:
        found = [
            ToolFinding(path="app/b.py", line=9, cwe=None, key="App0001", cwes=frozenset(cwes)),
            ToolFinding(path="app/d.py", line=21, cwe=78, key="App0002"),
        ]
        return score(corpus, found)["layer2"]["accuracy"]

    check(l2_with({564}) == 1.0, f"CWE-564 (a narrower SQL injection) scored {l2_with({564})}, expected 1.0")
    check(l2_with({89, 943}) == 1.0, f"a claim naming CWE-89 and CWE-943 scored {l2_with({89, 943})}, expected 1.0")
    check(l2_with({943}) == 0.75, f"the parent CWE alone scored {l2_with({943})}, expected 0.75 over two flows")
    check(l2_with({90}) == 0.5, f"another class alone scored {l2_with({90})}, expected 0.5 over two flows")

    # A result that is not a finding scores nothing: a kind that says there is no
    # problem, an accepted suppression, a baseline result the scan no longer finds.
    standing = _sarif_document(perfect[:2], "ruleid")
    for marks in (
        {"kind": "pass"},
        {"kind": "notApplicable"},
        {"kind": "informational"},
        {"suppressions": [{"kind": "inSource"}]},
        {"suppressions": [{"kind": "external", "status": "accepted"}]},
        {"baselineState": "absent"},
    ):
        document = json.loads(json.dumps(standing))
        for result in document["runs"][0]["results"]:
            result.update(marks)
        check(not tool_findings_from_sarif(document), f"a result marked {marks} was read as a finding")
    for marks in (
        {"kind": "fail"},
        {"kind": "review"},
        {"suppressions": [{"kind": "inSource", "status": "rejected"}]},
        {"suppressions": [{"kind": "inSource", "status": "underReview"}]},
        {"baselineState": "new"},
    ):
        document = json.loads(json.dumps(standing))
        for result in document["runs"][0]["results"]:
            result.update(marks)
        check(len(tool_findings_from_sarif(document)) == 2, f"a result marked {marks} was not read as a finding")

    # Every location of a result is read, and an artifact named by index or a rule
    # named by reference index resolves through the run.
    multi = json.loads(json.dumps(standing))
    multi["runs"][0]["results"] = [
        {"ruleId": "CWE-89", "locations": standing["runs"][0]["results"][0]["locations"] + [{"physicalLocation": {"artifactLocation": {"uri": "app/c.py"}, "region": {"startLine": 5}}}]},
    ]
    multi_rep = score(corpus, tool_findings_from_sarif(multi))
    check(multi_rep["layer1"]["tp"] == 1 and multi_rep["layer1"]["fp"] == 1, f"a result's second location was not read: {multi_rep['layer1']}")
    indexed = json.loads(json.dumps(standing))
    indexed["runs"][0]["artifacts"] = [{"location": {"uri": "app/b.py"}}, {"location": {"uri": "app/d.py"}}]
    for i, result in enumerate(indexed["runs"][0]["results"]):
        result["locations"][0]["physicalLocation"]["artifactLocation"] = {"index": i}
    check(score(corpus, tool_findings_from_sarif(indexed))["layer1"]["tp"] == 2, "an artifact named by index was not resolved")
    by_reference = json.loads(json.dumps(standing))
    for i, result in enumerate(by_reference["runs"][0]["results"]):
        del result["ruleId"]
        result["rule"] = {"index": i}
    check(score(corpus, tool_findings_from_sarif(by_reference))["layer2"]["accuracy"] == 1.0, "a rule named by reference index was not read")

    # Duplicates and findings on no declared flow are reported, never charged.
    dup = perfect + [
        ToolFinding(path="app/b.py", line=9, cwe=89, key=""),
        ToolFinding(path="app/b.py", line=10, cwe=89, key=""),
        ToolFinding(path="app/docker-compose.yml", line=3, cwe=798, key=""),
        ToolFinding(path="vendor/lib.py", line=3, cwe=89, key=""),
    ]
    dup_rep = score(corpus, dup)
    check(dup_rep["triple"] == rep["triple"], f"duplicates and unclaimed findings moved the triple to {dup_rep['triple']}")
    check(dup_rep["layer1"]["duplicates"] == 1, f"duplicates = {dup_rep['layer1']['duplicates']}, expected 1")
    check(
        dup_rep["layer1"]["unclaimed"] == {"a vulnerable flow's file, away from its line": 1, "dependency, lock and container files": 1, "outside every application": 1},
        f"unclaimed = {dup_rep['layer1']['unclaimed']}",
    )

    # Paths: Windows separators and file URIs name the same file; a bare file name
    # two applications share names neither; a finding without a line claims no
    # flow; a key spares the line and never the file.
    windows = [ToolFinding(path="C:\\scan\\app\\b.py", line=9, cwe=89, key=""), ToolFinding(path="file:///scan/app/d.py", line=21, cwe=78, key="")]
    check(score(corpus, windows)["layer1"]["tp"] == 2, "a Windows path or a file URI did not match its flow")
    bare = [ToolFinding(path="e.py", line=4, cwe=89, key="")]
    check(score(corpus, bare)["layer1"]["fp"] == 0, "a bare file name two applications share claimed a flow")
    lineless = [ToolFinding(path="app/b.py", line=0, cwe=89, key="")]
    check(score(corpus, lineless)["layer1"]["tp"] == 0, "a finding without a line claimed a flow")
    keyed_elsewhere = [ToolFinding(path="other/b.py", line=9, cwe=89, key="App0001")]
    check(score(corpus, keyed_elsewhere)["layer1"]["tp"] == 0, "a key on another file claimed a flow")
    keyed_pathless = [ToolFinding(path="", line=0, cwe=89, key="App0001"), ToolFinding(path="", line=0, cwe=78, key="App0002")]
    check(score(corpus, keyed_pathless)["layer1"]["tp"] == 0, "a key without a file claimed a flow")
    keyed_off_line = [ToolFinding(path="app/b.py", line=40, cwe=89, key="App0001")]
    check(score(corpus, keyed_off_line)["layer1"]["tp"] == 1, "a key on the right file did not spare the line")

    # A finding on two flows' statements judges the one that starts nearer,
    # whatever the answer key's row order.
    near = {"flow_id": "App0001_b01", "cwe": 89, "verdict": SANITIZED_EFFECTIVE, "expects_finding": False, "sink_path": "app/b.py", "sink_line": 8, "sink_line_end": 10, "hops": [], "edges": []}
    for position in ("first", "last"):
        ordered = _selftest_corpus()
        if position == "first":
            ordered.flows.insert(0, near)
            ordered.apps[0]["flows"].insert(0, near)
        else:
            ordered.flows.append(near)
            ordered.apps[0]["flows"].append(near)
        near_rep = score(ordered, [ToolFinding(path="app/b.py", line=9, cwe=89, key=""), perfect[1], perfect[2]])
        check(
            (near_rep["layer1"]["tp"], near_rep["layer1"]["fp"], near_rep["layer1"]["fn"]) == (2, 0, 0),
            f"with a benign statement around the vulnerable sink listed {position}, a finding on the sink scored {near_rep['layer1']}",
        )

    # A sink statement that opens a block spans it: a finding on its last line
    # judges the flow, and one a line outside either end does not.
    block = _selftest_corpus()
    block.flows[0]["sink_line_end"] = 11
    for line, tp, where in ((11, 2, "on the last line of"), (8, 1, "a line above"), (12, 1, "a line below")):
        block_rep = score(block, [ToolFinding(path="app/b.py", line=line, cwe=89, key=""), perfect[1], perfect[2]])
        check(block_rep["layer1"]["tp"] == tp, f"a finding {where} a sink statement spanning lines 9-11 scored TP {block_rep['layer1']['tp']}, expected {tp}")

    # One SARIF, one tree: the same files under two folders is refused; an absolute
    # and a relative spelling of one folder is not.
    two_trees = [ToolFinding(path="x/app/b.py", line=9, cwe=89, key=""), ToolFinding(path="y/app/d.py", line=21, cwe=78, key="")]
    check(mixed_trees(corpus, two_trees) is not None, "a scan of two trees was not refused")
    one_tree = [ToolFinding(path="/abs/x/app/b.py", line=9, cwe=89, key=""), ToolFinding(path="app/d.py", line=21, cwe=78, key="")]
    check(mixed_trees(corpus, one_tree) is None, "one tree written two ways was refused")

    # An app whose flows are all vulnerable has no negative class. A tool that
    # judged every one of them correctly must not be treated as having J = 0 and
    # skipped by the layer-3 guard.
    check(LayerOneResult(tp=3, fn=0, tn=0, fp=0).youden_j == 1.0, "one-sided perfect J is not 1.0")
    check(LayerOneResult(tp=0, fn=3, tn=0, fp=0).youden_j == -1.0, "one-sided total-miss J is not -1.0")
    check(abs(LayerOneResult(tp=3, fn=1, tn=2, fp=2).youden_j - (0.75 + 0.5 - 1.0)) < 1e-9, "two-sided J no longer equals sensitivity + specificity - 1")

    # An application without an edge still counts in planted-CWE recall.
    solo_flow = {"flow_id": "Solo0001", "cwe": 79, "verdict": UNSANITIZED, "expects_finding": True, "sink_path": "solo/web.py", "sink_line": 7, "hops": [], "edges": []}
    solo = _corpus_with(
        [
            {
                "app_id": "solo",
                "services": [{"node_index": 0, "path": "solo/web.py", "service": "web"}],
                "flows": [solo_flow],
                "planted_cwes": [79],
                "chain": {"edges": [], "entry_cwe": None, "entry_weakness_real": True, "impact_cwe": None, "completes": False},
            }
        ]
    )
    solo_rep = score(solo, perfect + [ToolFinding(path="solo/web.py", line=7, cwe=79, key="")])
    check(solo_rep["layer3"]["cwe_recall_apps"] == 2 and solo_rep["layer3"]["cwe_recall"] == 1.0, f"an application without an edge was left out of planted-CWE recall: {solo_rep['layer3']}")

    # The CSV answer key must score exactly what the in-memory corpus scores, and
    # a flow row without a line is refused rather than matched file-wide.
    flows_text, chains_text = public_csv_text(corpus)
    public = public_corpus_from_text(flows_text, chains_text)
    for label, findings in (
        ("perfect", perfect),
        ("null", []),
        ("noisy", noisy),
        ("misplaced", misplaced_findings),
        ("elsewhere", elsewhere),
        ("stray", stray),
        ("sprayed", sprayed),
        ("claimer", claimer),
        ("parented", parented),
        ("duplicates", dup),
    ):
        want, got = score(corpus, findings), score(public, findings)
        for key in ("layer1", "layer2", "layer3", "triple"):
            check(got[key] == want[key], f"public CSV round trip scores {key} {got[key]} for the {label} tool where the in-memory corpus scores {want[key]}")
    check(len(public.flows) == len(corpus.flows), f"public CSV round trip recovered {len(public.flows)} flows from {len(corpus.flows)}")
    two_public = public_corpus_from_text(*public_csv_text(two))
    for label, findings in (("silent", perfect), ("both", perfect + _shop_perfect()), ("through modules", perfect + through_modules)):
        want, got = score(two, findings), score(two_public, findings)
        check(
            got["triple"] == want["triple"] and got["layer3"] == want["layer3"],
            f"public CSV round trip of a foldered application scores the {label} tool {got['triple']} where the in-memory corpus scores {want['triple']}",
        )
    try:
        public_corpus_from_text(flows_text.replace("app/b.py,9", "app/b.py,0"), chains_text)
        check(False, "a flow row without a line was accepted")
    except SystemExit:
        pass
    block_public = public_corpus_from_text(*public_csv_text(block))
    check(_span(block_public.flows[0]) == (9, 11), f"public CSV round trip read the span 9-11 as {_span(block_public.flows[0])}")
    eleven = "\n".join(line if line.startswith("#") else line.rsplit(",", 1)[0] for line in flows_text.splitlines())
    check(all(_span(fl)[0] == _span(fl)[1] for fl in public_corpus_from_text(eleven, chains_text).flows), "an eleven-column key did not load each flow as its one line")
    try:
        public_corpus_from_text(flows_text.replace("app/b.py,9,9", "app/b.py,9,8"), chains_text)
        check(False, "a sink statement ending before it starts was accepted")
    except SystemExit:
        pass

    # The SARIF a tool writes, read through the same path as the command line.
    for rule_id, expected_cwe in (
        ("89", 89),
        ("CWE-89", 89),
        ("cwe-089", 89),
        ("taint:89", 89),
        ("CWE-89-2", 89),
        ("G306", None),
        ("B608", None),
        ("S2076", None),
        ("py/sql-injection", None),
    ):
        got = cwe_from_text(rule_id)
        check(got == expected_cwe, f"ruleId {rule_id!r} read as CWE {got}, expected {expected_cwe}")
    check(cwes_from_text("CWE-89: SQL Injection, CWE-943") == {89, 943}, "a tag naming two CWEs was not read as both")
    for style in ("ruleid", "tags", "taxa"):
        got = score(corpus, tool_findings_from_sarif(_sarif_document(perfect, style)))["triple"]
        check(got == rep["triple"], f"perfect findings with the CWE in {style} score {got}, expected {rep['triple']}")
    numbered = _sarif_document(perfect[:2] + [ToolFinding(path="app/x.py", line=1, cwe=None, key="")], "tags")
    numbered["runs"][0]["results"][2]["ruleId"] = "G306"
    num_rep = score(corpus, tool_findings_from_sarif(numbered))
    check(
        num_rep["layer1"]["fp"] == 0 and num_rep["layer3"]["entry_weakness_hits"] == 0,
        f"an unrelated rule numbered 306 scored {num_rep['layer1']['fp']} false positives and {num_rep['layer3']['entry_weakness_hits']} entry hits",
    )
    capec = _sarif_document(perfect[:1], "taxa")
    capec["runs"][0]["taxonomies"][0]["name"] = "CAPEC"
    capec["runs"][0]["tool"]["driver"]["rules"][0]["relationships"][0]["target"]["toolComponent"]["name"] = "CAPEC"
    check(not tool_findings_from_sarif(capec)[0].cwes, "a CAPEC taxon was read as a CWE")

    if failures:
        print("SELFTEST FAILED")
        for f in failures:
            print("  -", f)
        return 1
    print("SELFTEST PASSED")
    print()
    print(render(rep))
    return 0


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--flows", type=Path, help="public flows CSV (expectedresults-<version>.csv); pair with --chains")
    ap.add_argument("--chains", type=Path, help="public chains CSV (expectedresults-chains-<version>.csv); pair with --flows")
    ap.add_argument("--tool-sarif", type=Path, help="the tool output to score")
    ap.add_argument("--json", action="store_true", help="emit the report as JSON")
    ap.add_argument("--selftest", action="store_true", help="run the built-in checks")
    args = ap.parse_args(argv)

    if args.selftest:
        return run_selftest()
    if not args.tool_sarif:
        ap.error("--tool-sarif is required unless --selftest is given")
    if bool(args.flows) != bool(args.chains):
        ap.error("--flows and --chains go together")
    if not args.flows:
        ap.error("--flows with --chains is required unless --selftest is given")

    corpus = load_public_corpus(args.flows, args.chains)
    sarif = json.loads(args.tool_sarif.read_text(encoding="utf-8"))
    findings = tool_findings_from_sarif(sarif)
    problem = mixed_trees(corpus, findings)
    if problem:
        ap.exit(2, f"score_apps.py: error: {problem}\n")
    report = score(corpus, findings)
    report["inputs"] = scored_inputs({"flows": args.flows, "chains": args.chains, "sarif": args.tool_sarif}, sarif)
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(render(report))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

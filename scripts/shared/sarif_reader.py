"""Validate SARIF 2.1.0 and resolve references within each run.

Keep results grouped. Each benchmark decides how locations and threads
contribute to its own unit of measurement.
"""

from __future__ import annotations

import copy
import hashlib
import json
import math
import os
import re
import urllib.parse
from dataclasses import dataclass
from decimal import Decimal, InvalidOperation

from .cwe import cwe_candidates_from_props, cwe_taxa_by_guid, cwes_from_text, normalize_guid, reference_cwes
from .errors import Code, Refused, refusals_at
from .release import read_text_file


#: What the scorers read of a SARIF 2.1.0 file, as the type each property holds: a
#: dict for an object, a one-item list for an array of that item, a type for a
#: value. The rest of the file is not read, so it is not checked.
_REFERENCE = {"id": str, "guid": str, "index": int, "toolComponent": {"name": str, "guid": str, "index": int}}
_ARTIFACT = {"uri": str, "uriBaseId": str, "index": int}
_LOCATION = {"physicalLocation": {"artifactLocation": _ARTIFACT, "region": {"startLine": int, "charOffset": int, "byteOffset": int}}}
_STEP = {"index": int, "location": _LOCATION, "executionOrder": int}
_NOTIFICATION = {"level": str, "descriptor": _REFERENCE}
_OVERRIDE = {"descriptor": _REFERENCE, "configuration": {"level": str}}
_INVOCATION = {
    "startTimeUtc": str, "endTimeUtc": str, "executionSuccessful": bool, "exitCode": int,
    "processStartFailureMessage": str, "exitSignalName": str, "exitSignalNumber": int,
    "toolExecutionNotifications": [_NOTIFICATION], "toolConfigurationNotifications": [_NOTIFICATION],
    "notificationConfigurationOverrides": [_OVERRIDE], "ruleConfigurationOverrides": [_OVERRIDE],
}
_TAXON = {"id": str, "name": str, "guid": str}
_COMPONENT = {
    "name": str,
    "guid": str,
    "informationUri": str,
    "fullName": str,
    "version": str,
    "semanticVersion": str,
    "properties": dict,
    "taxa": [_TAXON],
    "notifications": [{"id": str, "guid": str, "defaultConfiguration": {"level": str}}],
    "rules": [{"id": str, "guid": str, "properties": dict, "defaultConfiguration": {"level": str},
               "relationships": [{"target": _REFERENCE, "kinds": [str]}]}],
}
_TOOL = {"driver": _COMPONENT, "extensions": [_COMPONENT], "properties": dict}
_SARIF = {
    "runs": [
        {
            "tool": _TOOL,
            "conversion": {"tool": _TOOL, "invocation": _INVOCATION},
            "taxonomies": [{"name": str, "guid": str, "taxa": [_TAXON]}],
            "properties": dict,
            "originalUriBaseIds": dict,
            "externalPropertyFileReferences": dict,
            "defaultEncoding": str,
            "artifacts": [{"location": _ARTIFACT, "parentIndex": int, "hashes": dict, "roles": [str],
                           "contents": {"text": str}, "sourceLanguage": str, "encoding": str}],
            "threadFlowLocations": [_STEP],
            "invocations": [_INVOCATION],
            "results": [
                {
                    "ruleId": str,
                    "ruleIndex": int,
                    "provenance": {"invocationIndex": int},
                    "rule": _REFERENCE,
                    "kind": str,
                    "level": str,
                    "baselineState": str,
                    "suppressions": [{"status": str}],
                    "properties": dict,
                    "taxa": [_REFERENCE],
                    "locations": [_LOCATION],
                    "analysisTarget": _ARTIFACT,
                    "relatedLocations": [{"physicalLocation": {"artifactLocation": _ARTIFACT}}],
                    "codeFlows": [{"threadFlows": [{"locations": [_STEP]}]}],
                }
            ],
        }
    ]
}


def _shape_problem(value, shape, where):
    """Find the first type mismatch in a consumed property. Optional nulls count as absent."""
    if value is None:
        return None
    if isinstance(shape, dict):
        if not isinstance(value, dict):
            return "%s is not an object" % where
        for name, inner in shape.items():
            problem = _shape_problem(value.get(name), inner, "%s.%s" % (where, name) if where else name)
            if problem:
                return problem
        return None
    if isinstance(shape, list):
        if not isinstance(value, list):
            return "%s is not an array" % where
        for i, item in enumerate(value):
            problem = "%s[%d] is null" % (where, i) if item is None else _shape_problem(item, shape[0], "%s[%d]" % (where, i))
            if problem:
                return problem
        return None
    if shape is int:
        return None if isinstance(value, int) and not isinstance(value, bool) else "%s is not an integer" % where
    return None if isinstance(value, shape) else "%s is not %s" % (where, {str: "a string", bool: "true or false"}.get(shape, "an object"))


def _json_number(text):
    """A JSON number written with a fraction or an exponent: the integer it is when
    it is whole. SARIF's schema is JSON Schema, to which 3.0 is the integer 3."""
    if len(text) > 1024:
        raise ValueError("number too long")
    try:
        value = Decimal(text)
    except InvalidOperation as exc:
        raise ValueError("invalid number") from exc
    if not value.is_finite() or value.adjusted() > 308:
        raise ValueError("non-finite or out-of-range number")
    if value == value.to_integral_value():
        return int(value)
    rounded = float(value)
    if not math.isfinite(rounded):
        raise ValueError("out-of-range fraction")
    return rounded


def _json_int(text):
    """A JSON number written without a fraction or an exponent, within the bounds
    ``_json_number`` keeps; ``int`` reads it far faster than ``Decimal``."""
    if len(text) > 1024:
        raise ValueError("number too long")
    if len(text) - text.startswith("-") > 309:
        raise ValueError("non-finite or out-of-range number")
    return int(text)


def _json_object(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError("duplicate property %r" % key)
        obj[key] = value
    return obj


def _clang_diagnostics(run):
    """Clang's numeric diagnostic IDs are local to the compiler."""
    driver = ((run or {}).get("tool") or {}).get("driver") or {}
    return (driver.get("name") or "").strip().casefold() == "clang"


#: The rule ids GCC gives a diagnostic that ends a compilation and carries no option.
_GCC_FAILURES = ("fatal error", "error", "internal compiler error", "sorry, unimplemented")


def notification_errors(run, invocation, index=None):
    """Only notification errors imply run failure. A finding may itself have error severity."""
    errors = []
    for channel in ("toolExecutionNotifications", "toolConfigurationNotifications"):
        for n, note in enumerate(invocation.get(channel) or []):
            with refusals_at(f"{channel}[{n}]"):
                level = note.get("level")
                if level not in (None, "warning", "note", "none", "error"):
                    raise Refused(Code.INVALID_INVOCATION, "unrecognized notification severity %r" % level)
                if level is None or (level != "error" and note.get("descriptor")):
                    if index is None:
                        index = _descriptor_index(run, "notifications")
                    ref = {"rule": note.get("descriptor") or {}}
                    key, candidates, _, _ = _rule_matches(ref, run, index)
                    if level is None or candidates or invocation.get("notificationConfigurationOverrides"):
                        level = _configuration_level(ref, run, index, key, candidates, invocation, notification=True)
                if level == "error":
                    errors.append(note)
    return errors


def _failure_notes(errors):
    for note in errors:
        message = note.get("message")
        reason = message.get("text") if isinstance(message, dict) else None
        locations = note.get("locations")
        location = locations[0] if isinstance(locations, list) and locations else None
        physical = location.get("physicalLocation") if isinstance(location, dict) else None
        artifact = physical.get("artifactLocation") if isinstance(physical, dict) else None
        uri = artifact.get("uri") if isinstance(artifact, dict) else None
        details = [" ".join(s.split())[:240] for s in (uri, reason) if isinstance(s, str) and s.strip()]
        if details:
            return " - " + " - ".join(details)
    return " - check the tool log"


def _has_rule_reference(result):
    return _stated_rule_id(result) is not None or _rule_position(result) is not None or bool((result.get("rule") or {}).get("guid"))


def _compiler_level(result, run, index, key, candidates):
    if result.get("level") is not None:
        return result["level"]
    if result.get("kind") not in (None, "fail"):
        return "none"
    invocations = run.get("invocations") or []
    number = (result.get("provenance") or {}).get("invocationIndex")
    if number is None:
        number = 0 if len(invocations) == 1 else -1
    invocation = {} if number == -1 else _indexed(invocations, number, "invocations", Code.INVALID_INVOCATION)
    return _configuration_level(result, run, index, key, candidates, invocation)


def _configuration_level(result, run, index, key, candidates, invocation, *, notification=False):
    kind = "notification" if notification else "compiler"
    code = Code.INVALID_INVOCATION if notification else Code.COMPILER_ERROR
    field = "notificationConfigurationOverrides" if notification else "ruleConfigurationOverrides"
    entry = index.get(key)
    if entry is None or (not candidates and (_rule_position(result) is not None or (entry["ids"] and _has_rule_reference(result)))):
        raise Refused(code, f"cannot resolve {kind} severity for an undeclared rule or notification")
    defaults = entry["levels"]
    overrides: dict = {}
    for override in invocation.get(field) or []:
        level = (override.get("configuration") or {}).get("level")
        if level is None:
            continue
        ref = {"rule": override.get("descriptor") or {}}
        owner, selected, _, _ = _rule_matches(ref, run, index)
        if owner != key:
            continue
        if not selected and _stated_rule_id(ref) and _stated_rule_id(ref) == _stated_rule_id(result):
            if candidates:
                raise Refused(code, f"unresolved {kind} severity override")
            selected = (None,)
        for pos in selected:
            if overrides.setdefault(pos, level) != level:
                raise Refused(code, f"contradictory {kind} severity overrides")
    if notification and any(defaults[p] == "error" for p in candidates):
        # SARIF 3.58.6 forbids overriding an error notification to hide a failed run.
        return "error"
    levels = {overrides.get(pos, defaults[pos] if pos is not None else "warning") for pos in candidates or (None,)}
    if len(levels) != 1 or not levels <= {"none", "note", "warning", "error"}:
        raise Refused(code, f"ambiguous {kind} severity")
    return levels.pop()


def _check_diagnostic(result, run, index, rule, key, candidates, gcc, clang):
    if rule and "/" in rule:
        # A declared slash-delimited ID names its own rule. An undeclared suffix
        # on a diagnostic inherits the parent diagnostic's semantics.
        declared = index[key]["ids"][candidates[0]] if candidates else None
        rule = declared or rule.partition("/")[0]
    if rule == "clang-diagnostic-error":
        raise Refused(Code.COMPILER_ERROR, "Clang reported a compiler error (clang-diagnostic-error), check the build log")
    if not (gcc or clang):
        return
    level = _compiler_level(result, run, index, key, candidates)
    if level not in ("error", "warning", "note", "none"):
        raise Refused(Code.COMPILER_ERROR, "unrecognized compiler severity %r" % level)
    if gcc and (rule in _GCC_FAILURES or level == "error"):
        raise Refused(Code.COMPILER_ERROR, "GCC failed to compile this file (%s). Analysis completion is unknown, check the build log" % (rule or "error"))
    if clang and level == "error" and key in (None, _UNRESOLVED):
        driver = (run.get("tool") or {}).get("driver") or {}
        analyzer = (driver.get("fullName") or "").strip().casefold() == "clang static analyzer"
        if not analyzer or not rule or rule.isdigit() or rule.startswith("err_"):
            raise Refused(Code.COMPILER_ERROR, "Clang reported compiler error %s or an ambiguous driver error, check the build log" % (rule or "(no rule)"))


def _check_result_state(result):
    if result.get("kind") not in (None, "fail", "open", "review", "pass", "informational", "notApplicable"):
        raise Refused(Code.INVALID_SARIF, f"invalid result kind {result['kind']!r}")
    if result.get("baselineState") not in (None, "new", "unchanged", "updated", "absent"):
        raise Refused(Code.INVALID_SARIF, f"invalid baselineState {result['baselineState']!r}")
    for suppression in result.get("suppressions") or ():
        if suppression.get("status") not in (None, "accepted", "rejected", "underReview"):
            raise Refused(Code.INVALID_SARIF, f"invalid suppression status {suppression['status']!r}")


@dataclass(frozen=True)
class ValidatedRun:
    run: dict
    findings: tuple[tuple[int, dict, str | None, frozenset[int]], ...]
    finding_kinds: dict[str, int]
    undeclared_rule_findings: int
    numeric_only_cwe_findings: int
    numeric_cwe_evidence: tuple[tuple[int, tuple[int, ...]], ...]
    unresolved_base_ids: list[str]
    error_counts: tuple[int, ...]
    inventory_paths: tuple[str, ...]
    artifact_paths: tuple[str, ...]
    artifact_hashes: tuple[tuple[str, str], ...]


@dataclass(frozen=True)
class ValidatedScan:
    """A scoring snapshot. Edited input must go through validation again."""

    contexts: tuple[ValidatedRun, ...]
    origins: tuple[str, ...] = ()
    sources: tuple[dict, ...] = ()

    def mutable_copy(self):
        return {"version": "2.1.0", "runs": copy.deepcopy([context.run for context in self.contexts])}


def _check_invocation(owner, invocation, where, index=None):
    with refusals_at(where):
        if invocation.get("processStartFailureMessage") is not None:
            raise Refused(Code.INCOMPLETE_SCAN, "processStartFailureMessage indicates that the process failed to start")
        for field in ("exitSignalName", "exitSignalNumber"):
            if invocation.get(field) is not None:
                raise Refused(Code.INCOMPLETE_SCAN, f"process terminated by signal ({field}={invocation[field]!r})")
        errors = notification_errors(owner, invocation, index)
        if invocation.get("executionSuccessful") is False:
            raise Refused(Code.INCOMPLETE_SCAN, f"executionSuccessful is false{_failure_notes(errors)}")
        if errors:
            raise Refused(Code.INCOMPLETE_SCAN, f"reported an error notification{_failure_notes(errors)}")
        return len(errors)


def _check_invocations(run, where):
    converter = run.get("conversion") or {}
    if converter.get("invocation") is not None:
        _check_invocation(converter, converter["invocation"], f"{where}.conversion.invocation")
    index = None
    counts = []
    for j, invocation in enumerate(run.get("invocations") or []):
        if index is None and (invocation.get("toolExecutionNotifications") or invocation.get("toolConfigurationNotifications")):
            index = _descriptor_index(run, "notifications")
        counts.append(_check_invocation(run, invocation, f"{where}.invocations[{j}]", index))
    return tuple(counts)


def _validated_run(run, where):
    errors = _check_invocations(run, where)
    external = run.get("externalPropertyFileReferences") or {}
    # A self-contained taxon reference can identify a CWE without its external taxonomy.
    for key in ("results", "artifacts", "threadFlowLocations", "driver", "extensions", "invocations", "conversion"):
        if external.get(key) not in (None, []):
            raise Refused(Code.EXTERNAL_DATA, "%s references external %s; export a self-contained scan" % (where, key))
    if not isinstance(run.get("results"), list):
        raise Refused(Code.INCOMPLETE_SCAN, "%s.results must be an array (use [] for a completed scan with no results)" % where)
    for base, location in (run.get("originalUriBaseIds") or {}).items():
        problem = _shape_problem(location, _ARTIFACT, "%s.originalUriBaseIds[%r]" % (where, base))
        if problem:
            raise Refused(Code.INVALID_URI, problem)
    with refusals_at(where):
        guids = cwe_taxa_by_guid(run)
        index = run_rule_index(run, guids)
        metadata = _ArtifactMetadata(run)
    declared = any(entry["by_position"] for entry in index.values())
    driver = (run.get("tool") or {}).get("driver") or {}
    name = driver.get("name") or ""
    gcc = name.startswith("GNU ") or name.casefold() in ("gcc", "g++")
    clang = _clang_diagnostics(run)
    kinds: dict[str, int] = {}
    findings = []
    numeric_evidence = []
    undeclared = numeric_only = 0
    for at, result in enumerate(run["results"]):
        with refusals_at(f"{where}.results[{at}]"):
            _check_result_state(result)
            counted = is_finding(result)
            metadata.observe(result, counted)
            stated = result.get("ruleId") or (result.get("rule") or {}).get("id")
            if not counted and not (gcc or clang or not stated or stated.partition("/")[0] == "clang-diagnostic-error"):
                continue
            key, candidates, position, explicit = _rule_matches(result, run, index)
            rule = _stated_rule_id(result)
            if rule is None and position is not None:
                rule = index[key]["ids"][position]
            _check_diagnostic(result, run, index, rule, key, candidates, gcc, clang)
            if counted:
                kind = result.get("kind") or "fail"
                kinds[kind] = kinds.get(kind, 0) + 1
                undeclared += declared and position is None and _has_rule_reference(result)
                cwes, numeric = _resolved_cwes(result, index, run, guids, key, position, explicit)
                if numeric:
                    numeric_only += numeric == cwes
                    numeric_evidence.append((at, tuple(sorted(numeric))))
                findings.append((at, result, rule, frozenset(cwes)))
    with refusals_at(where):
        unresolved = unresolved_bases(run, metadata.bases)
    return ValidatedRun(run, tuple(findings), kinds, undeclared, numeric_only, tuple(numeric_evidence), unresolved, errors,
                        tuple(metadata.paths), tuple(metadata.artifact_paths), tuple(metadata.bindings))


def validated_runs(doc):
    """Check in-memory input afresh, reusing the file reader's run-local validation."""
    if isinstance(doc, ValidatedScan):
        return doc.contexts
    problem = _shape_problem(doc, _SARIF, "")
    if problem:
        raise Refused(Code.INVALID_SARIF, problem)
    if not doc.get("runs"):
        raise Refused(Code.INVALID_SARIF, "the SARIF file contains no runs")
    return tuple(_validated_run(run, run_place(doc, i)) for i, run in enumerate(doc["runs"]))


def sarif_from_text(text, name="the SARIF file"):
    """Validate and resolve one scan before any benchmark-specific attribution."""
    try:
        doc = json.loads(text.lstrip("\ufeff"), parse_int=_json_int, parse_float=_json_number, parse_constant=_json_number, object_pairs_hook=_json_object)
    except RecursionError:
        raise Refused(Code.NESTING_LIMIT, "%s nests its values deeper than this scorer reads" % name) from None
    except ValueError as exc:
        raise Refused(Code.INVALID_JSON, "%s is not JSON: %s" % (name, exc)) from exc
    if not isinstance(doc, dict) or not isinstance(doc.get("runs"), list):
        raise Refused(Code.NOT_SARIF, "%s is not a SARIF file: it holds no array of runs" % name)
    if doc.get("version") != "2.1.0":
        stated = "no SARIF version" if doc.get("version") is None else "its SARIF version as %s" % json.dumps(doc.get("version"))
        raise Refused(Code.UNSUPPORTED_SARIF_VERSION, "%s gives %s; the scorer reads SARIF 2.1.0" % (name, stated))
    problem = _shape_problem(doc, _SARIF, "")
    if problem:
        raise Refused(Code.INVALID_SARIF, "%s is not SARIF 2.1.0: %s" % (name, problem))
    if not doc["runs"]:
        raise Refused(Code.INVALID_SARIF, "%s contains no runs" % name)
    prefix = "" if name == "the SARIF file" else os.path.basename(str(name)) + " "
    return ValidatedScan(tuple(_validated_run(run, f"{prefix}runs[{i}]") for i, run in enumerate(doc["runs"])))


def read_sarif(path):
    return read_scan([path])


def scan_files(paths):
    """Expand directories one level in filename order, keeping explicit files in argument order."""
    out = []
    for path in paths:
        path = str(path)
        if not os.path.isdir(path):
            out.append(path)
            continue
        try:
            with os.scandir(path) as entries:
                names = sorted(e.name for e in entries if e.name.lower().endswith((".sarif", ".sarif.json")) and e.is_file())
        except OSError as exc:
            raise Refused(Code.SCAN_UNREADABLE, "cannot read %s: %s" % (path, exc)) from exc
        if not names:
            raise Refused(Code.EMPTY_SCAN, "%s holds no .sarif file" % path)
        out += [os.path.join(path, name) for name in names]
    return out


def read_scan(files, records=None):
    """Concatenate runs in input order and retain each file's label and local run indices."""
    files = list(files)
    if not files:
        raise Refused(Code.EMPTY_SCAN, "no SARIF files were supplied")
    contexts, origins, sources = [], [], []
    for n, path in enumerate(files, 1):
        label = "sarif" if len(files) == 1 else "sarif %d" % n
        shard = sarif_from_text(read_text_file(path, records, label, code=Code.SCAN_UNREADABLE), str(path))
        contexts.extend(shard.contexts)
        for i in range(len(shard.contexts)):
            origins.append("%s runs[%d]" % (os.path.basename(str(path)), i))
            sources.append({"file": label, "run": i})
    return ValidatedScan(tuple(contexts), tuple(origins), tuple(sources))


def run_source(sarif, number):
    sources = sarif.sources if isinstance(sarif, ValidatedScan) else ()
    return sources[number] if sources else {"file": None, "run": number}


def run_place(sarif, number):
    """Where run ``number`` of a scan sits, for a refusal to name: the file
    ``read_scan`` took it from and its position there, else its position alone."""
    origins = sarif.origins if isinstance(sarif, ValidatedScan) else ()
    return origins[number] if number < len(origins) else "runs[%d]" % number


_CONTROL_CHARACTER = re.compile(r"[\x00-\x1f]")


def _path_slashes(uri):
    path = str(uri or "").replace("\\", "/")
    if path.startswith("//?/"):
        # A Windows device prefix contains a literal question mark, not a query.
        if re.match(r"^//\?/UNC/[^/]+/[^/]+(?:/|$)", path, re.I):
            return "//" + path[8:]
        if re.match(r"^//\?/[A-Za-z]:/", path):
            return path[4:]
        raise Refused(Code.INVALID_URI, "unsupported Windows device path")
    return path


class _UnsupportedScheme(Refused):
    """An ancillary artifact can refer to a resource outside the source tree."""


def _split_uri(uri):
    path = _path_slashes(uri)
    if _CONTROL_CHARACTER.search(path):
        raise Refused(Code.INVALID_URI, "control character in artifact URI")
    if re.match(r"^[A-Za-z]:/", path):
        path = "file:///" + path
    try:
        parts = urllib.parse.urlsplit(path)
    except ValueError as exc:
        raise Refused(Code.INVALID_URI, "invalid artifact URI: %s" % exc) from exc
    if parts.scheme and parts.scheme != "file":
        if parts.scheme not in ("http", "https", "ssh", "sftp"):
            raise _UnsupportedScheme(Code.INVALID_URI, "unsupported artifact URI scheme: %r" % parts.scheme)
        if not parts.netloc:
            raise Refused(Code.INVALID_URI, "missing authority for artifact URI scheme %r" % parts.scheme)
    return parts


def uri_segments(uri):
    """Compare path segments only, with a separate identity for each absolute root.

    SARIF 3.10.2 forbids erasing parent segments: a producer-side symlink could
    make that collapse point to a different file.
    """
    parts = _split_uri(uri)
    authority = parts.netloc
    path = parts.path
    if parts.scheme == "file" and authority.lower() == "localhost":
        authority = ""
    if parts.scheme == "file" and re.fullmatch("[A-Za-z]:", authority):
        path, authority = "/" + authority + path, ""
    try:
        segments = [urllib.parse.unquote(s, errors="strict") for s in path.split("/") if s]
    except UnicodeDecodeError as exc:
        raise Refused(Code.INVALID_URI, "invalid UTF-8 in artifact URI: %s" % exc) from exc
    if any("/" in s or "\\" in s or "\0" in s for s in segments):
        raise Refused(Code.INVALID_URI, "encoded path separator or null in artifact URI")
    segments = [s for s in segments if s != "."]
    if parts.scheme not in ("", "file"):
        userinfo, at, hostport = authority.rpartition("@")
        root = ["", parts.scheme + "://" + userinfo + at + hostport.lower()]
    elif authority:
        root = ["", "", authority.lower()]
    elif segments and re.fullmatch("[A-Za-z]:", segments[0]):
        root = ["", segments.pop(0).upper()]
    elif path.startswith("/"):
        root = [""]
    else:
        root = []
    return tuple(root + segments)


def has_file_path(uri):
    """A helper needs a filename. A directory, query or fragment cannot own a sink."""
    uri_segments(uri)
    path = _split_uri(uri).path
    name = urllib.parse.unquote(path.rsplit("/", 1)[-1], errors="strict")
    return name not in ("", ".", "..") and not re.fullmatch("[A-Za-z]:", name)


def conflicting_roots(folders):
    """Two incompatible roots, or None if every shorter relative path is a suffix.
    A parent segment in either of two spellings keeps them apart (SARIF 3.10.2)."""
    ordered = sorted(set(folders), key=lambda f: (len(f), f))
    for short, long in zip(ordered, ordered[1:]):
        if ".." in short or ".." in long or (short and (not short[0] or long[-len(short):] != short)):
            return short, long
    return None


class ArtifactScope:
    """A competing published path disproves ownership of an unqualified location."""

    def __init__(self, scope, contexts):
        self.scope = scope
        self.foreign: set[str] = set()
        self._by_name: dict[str, list[tuple[tuple[str, ...], str]]] = {}
        if scope is None:
            return
        for context in contexts:
            for uri in context.artifact_paths:
                parts = uri_segments(uri)
                if not parts or not has_file_path(uri):
                    continue
                try:
                    scope.relative(parts, uri)
                except Refused as exc:
                    if exc.code != Code.WRONG_BENCHMARK:
                        raise
                    if uri not in self.foreign:
                        self.foreign.add(uri)
                        folded = tuple(p.casefold() for p in parts)
                        self._by_name.setdefault(folded[-1], []).append((folded, uri))

    def check(self, uri, source):
        if not self.foreign or not source:
            return
        parts = uri_segments(uri)
        if not parts or self.scope.relative(parts, uri) is not None:
            return
        # A rebased checkout may add a prefix. A short reference may omit
        # part of the path under the key. Compare the entire available suffix.
        suffix = tuple(p.casefold() for p in source[-len(parts):])
        for other, path in self._by_name.get(suffix[-1], ()):
            if other[-len(suffix):] == suffix:
                raise Refused(Code.WRONG_BENCHMARK, f"location {uri!r} can also identify artifact {path!r} in another benchmark. "
                              "Export the full suite or graph path to establish ownership")


#: The key of a rule reference that names a tool component its run does not have.
_UNRESOLVED = object()


def _tool_components(run):
    """The tool components of a run as (key, component): the driver under None and
    each extension under its position in ``tool.extensions``."""
    tool = (run or {}).get("tool") or {}
    driver = tool.get("driver")
    out: list[tuple[int | None, dict]] = [(None, driver if isinstance(driver, dict) else {})]
    for position, ext in enumerate(tool.get("extensions") or []):
        out.append((position, ext if isinstance(ext, dict) else {}))
    return out


def _rule_component(result, run):
    """SARIF 3.54.2 selects by extension index or GUID, defaulting to the driver."""
    ref = result.get("rule") if isinstance(result.get("rule"), dict) else {}
    comp = ref.get("toolComponent")
    if not isinstance(comp, dict):
        return None
    components = _tool_components(run)
    selected = components
    position = comp.get("index")
    if position is not None and position < -1:
        raise Refused(Code.INVALID_RULE, "invalid rule.toolComponent.index")
    if position is not None and position >= 0:
        selected = components[position + 1:position + 2]
    elif not comp.get("guid"):
        selected = components[:1]
    if comp.get("guid"):
        guid = normalize_guid(comp["guid"])
        matching = {key for key, c in components if normalize_guid(c.get("guid")) == guid}
        if matching:
            selected = [(key, c) for key, c in selected if key in matching]
            if not selected:
                raise Refused(Code.INVALID_RULE, "rule component guid disagrees with the selected component")
        elif len(selected) != 1 or position in (None, -1):
            return _UNRESOLVED
        elif selected[0][1].get("guid"):
            raise Refused(Code.INVALID_RULE, "rule component guid disagrees with the selected component")
    if len(selected) != 1:
        return _UNRESOLVED
    key, component = selected[0]
    if comp.get("name") is not None and comp["name"] != component.get("name"):
        if comp.get("guid"):
            raise Refused(Code.INVALID_RULE, "rule component name disagrees with component guid")
        raise Refused(Code.INVALID_RULE, "rule component name disagrees with the selected component")
    return key


def _rule_position(result):
    """Reconcile ruleIndex and rule.index, treating -1 as unspecified."""
    ref = result.get("rule") if isinstance(result.get("rule"), dict) else {}
    positions = {p for p in (result.get("ruleIndex"), ref.get("index")) if p is not None}
    if len(positions) > 1 or any(p < -1 for p in positions):
        raise Refused(Code.INVALID_RULE, "invalid or contradictory ruleIndex and rule.index")
    return next(iter(positions), None) if -1 not in positions else None


def _stated_rule_id(result):
    """The rule id a result states: its ruleId, else its rule reference's id."""
    rid = result.get("ruleId")
    other = (result.get("rule") or {}).get("id")
    if rid is not None and other is not None and rid != other:
        raise Refused(Code.INVALID_RULE, "contradictory ruleId and rule.id")
    return rid if rid is not None else other


def sarif_rule_id(result, run, rule_index=None):
    """A result's rule: the id it states, or the id of the rule its position names
    in the tool component its rule reference names."""
    rid = _stated_rule_id(result)
    if rid is None:
        index = rule_index if rule_index is not None else run_rule_index(run)
        key, _, position, _ = _rule_matches(result, run, index)
        if position is not None:
            rid = index[key]["ids"][position]
    return rid


def _indexed(items, index, field, code):
    if not 0 <= index < len(items):
        raise Refused(code, "%s index %d is out of range" % (field, index))
    return items[index]


def _artifact_parts(location, run, checks):
    """Return the reference and queue any redundant spelling for comparison."""
    uri, base = location.get("uri"), location.get("uriBaseId")
    index = location.get("index")
    if index in (None, -1):
        return uri or "", base
    artifact = _indexed(run.get("artifacts") or [], index, "artifacts", Code.INVALID_ARTIFACT)
    if artifact.get("parentIndex") is not None:
        raise Refused(Code.INVALID_ARTIFACT, "artifacts[%d] is a nested artifact; export top-level benchmark files" % index)
    cached = artifact.get("location") or {}
    if cached.get("index") not in (None, -1, index):
        raise Refused(Code.INVALID_ARTIFACT, "inconsistent artifacts[%d].location.index" % index)
    other, origin = cached.get("uri"), cached.get("uriBaseId")
    if not uri and not other:
        raise Refused(Code.INVALID_ARTIFACT, "artifacts[%d] has no URI" % index)
    if uri and not other:
        return uri, base if base is not None else origin
    if not uri and base is None:
        return other, origin
    if base is None and uri == other:
        base = origin
    if (uri or other, base) != (other, origin):
        checks.append((index, (uri or other, base), (other, origin)))
    return uri or other, base


def _is_absolute(uri):
    parts = _split_uri(uri)
    return bool(parts.netloc or parts.path.startswith("/"))


def _base_chain(base, run, checks):
    bases = run.get("originalUriBaseIds") or {}
    seen, chain = set(), []
    while base is not None:
        if base in seen:
            raise Refused(Code.INVALID_URI, "cyclic uriBaseId %r in originalUriBaseIds" % base)
        seen.add(base)
        entry = bases.get(base)
        if not isinstance(entry, dict):
            break
        prefix, base = _artifact_parts(entry, run, checks)
        if prefix:
            prefix = _path_slashes(prefix)
            if base is not None and (prefix.startswith("/") or _split_uri(prefix).scheme):
                raise Refused(Code.INVALID_URI, f"base URI {prefix!r} would replace parent base {base!r}")
            if prefix.lower() == "file://":
                prefix = "file:///"
            if "?" in prefix or "#" in prefix:
                raise Refused(Code.INVALID_URI, "ambiguous query or fragment in a base URI, encode literal filename characters")
            chain.append(prefix)
    return chain[::-1]


def _resolve_uri(uri, base, run, checks):
    if not uri:
        return ""
    out = ""
    for part in _base_chain(base, run, checks) + [_path_slashes(uri)]:
        parsed = _split_uri(part)
        if parsed.scheme or parsed.netloc or not out:
            out = part
        elif parsed.path.startswith("/"):
            parent = _split_uri(out)
            out = urllib.parse.urlunsplit((parent.scheme, parent.netloc, parsed.path, parsed.query, parsed.fragment))
        else:
            out = out + part if out.endswith("/") else out + "/" + part
    uri_segments(out)
    return out


def _same_artifact(left, right):
    """A trailing slash or final dot names a directory even after segment normalization."""
    return left == right or (uri_segments(left) == uri_segments(right) and has_file_path(left) == has_file_path(right))


def artifact_uri(location, run):
    """Resolve indexed and inline paths in the same run before checking identity."""
    if not isinstance(location, dict):
        return ""
    run = run or {}
    checks: list[tuple[int, tuple[str, str | None], tuple[str, str | None]]] = []
    uri, base = _artifact_parts(location, run, checks)
    resolved = _resolve_uri(uri, base, run, checks)
    compared = set()
    while checks:
        item = checks.pop()
        if item in compared:
            continue
        compared.add(item)
        index, inline, cached = item
        if not _same_artifact(_resolve_uri(*inline, run, checks), _resolve_uri(*cached, run, checks)):
            raise Refused(Code.INVALID_ARTIFACT, "artifact URI disagrees with artifacts[%d]" % index)
    return resolved


def physical_location(location, run):
    """(uri, startLine) of one SARIF location; ("", 0) when it has no physical
    location or its artifact names no file."""
    phys = location.get("physicalLocation") if isinstance(location, dict) else None
    if not isinstance(phys, dict):
        return "", 0
    region = phys.get("region")
    if region is not None and not isinstance(region, dict):
        raise Refused(Code.INVALID_LOCATION, "SARIF location region must be an object")
    line = (region or {}).get("startLine")
    if line is not None and (type(line) is not int or line < 1):
        raise Refused(Code.INVALID_LOCATION, "startLine must be positive in a SARIF location")
    return artifact_uri(phys.get("artifactLocation"), run), int(line or 0)


def result_locations(result, run):
    """Every location of a result as (uri, startLine). A location whose artifact
    names no file is left out: it points at nothing a key declares."""
    out = []
    for loc in result.get("locations") or []:
        uri, line = physical_location(loc, run)
        if uri:
            out.append((uri, line))
    return out


def _thread_location(hop, run):
    """Use the step's inline location or resolve its index in the same run."""
    location = hop.get("location")
    index = hop.get("index")
    if index not in (None, -1):
        cached = _indexed(run.get("threadFlowLocations") or [], index, "threadFlowLocations", Code.INVALID_TRACE)
        kept = cached.get("location")
        if cached.get("index") not in (None, -1, index):
            raise Refused(Code.INVALID_TRACE, "thread flow step disagrees with threadFlowLocations[%d]" % index)
        if location is None:
            location = kept
        elif kept is not None:
            uri, line = physical_location(location, run)
            cached_uri, cached_line = physical_location(kept, run)
            if line != cached_line or not _same_artifact(uri, cached_uri):
                raise Refused(Code.INVALID_TRACE, "thread flow step disagrees with threadFlowLocations[%d]" % index)
            return uri, line
    return physical_location(location, run)


def location_record(loc, uri, line, **position):
    artifact = ((loc or {}).get("physicalLocation") or {}).get("artifactLocation") or {}
    return dict(position, uri=artifact.get("uri"), artifact_index=artifact.get("index"), resolved_uri=uri, line=line or None)


def _known_order(step):
    order = step.get("executionOrder")
    if order is not None and (type(order) is not int or order < -1):
        raise Refused(Code.INVALID_TRACE, "executionOrder must be a nonnegative integer or -1 for unknown")
    return None if order == -1 else order


def _execution_order(hop, run):
    order = _known_order(hop)
    if hop.get("index") not in (None, -1):
        cached = _known_order(run["threadFlowLocations"][hop["index"]])
        if order is None:
            order = cached
        elif cached is not None and order != cached:
            raise Refused(Code.INVALID_TRACE, "thread step and cache disagree on executionOrder")
    return order


def thread_flows(result, run, records=None):
    """Each thread flow of a result as the (uri, startLine) of its steps, in order.
    They are kept apart: two flows of one result are two paths, not one."""
    out = []
    for flow_no, code_flow in enumerate(result.get("codeFlows") or []):
        for thread_no, thread in enumerate(code_flow.get("threadFlows") or []):
            steps, positions = [], []
            previous_order = -1
            for step_no, hop in enumerate(thread.get("locations") or []):
                uri, line = _thread_location(hop, run)
                order = _execution_order(hop, run)
                if order is not None:
                    if order <= previous_order:
                        raise Refused(Code.INVALID_TRACE, "known executionOrder values must increase within each thread")
                    previous_order = order
                if not uri:
                    continue
                steps.append((uri, line))
                if records is not None:
                    loc = hop.get("location")
                    if loc is None:
                        loc = run["threadFlowLocations"][hop["index"]].get("location")
                    positions.append(location_record(loc, uri, line, code_flow=flow_no, thread=thread_no, step=step_no))
            if steps:
                out.append(tuple(steps))
                if records is not None:
                    records.append(positions)
    return tuple(out)


def run_rule_index(run, cwe_guids=None):
    """Index rules by component, position, ID, GUID and ID/GUID pair within one run.

    Preserve all positions for severity checks. Only candidates with
    identical CWE evidence can share a representative for attribution."""
    return _descriptor_index(run, "rules", cwe_taxa_by_guid(run) if cwe_guids is None else cwe_guids)


def _descriptor_index(run, field, cwe_guids=None):
    index = {}
    for key, comp in _tool_components(run):
        bare = key is not None or not _clang_diagnostics(run)
        by_position, ids, guids = [], [], []
        by_id: dict[str, list[int]] = {}
        by_guid: dict[str, list[int]] = {}
        by_pair: dict[tuple, list[int]] = {}
        levels, explicit = [], []
        for position, rule in enumerate(comp.get(field) or []):
            rule = rule if isinstance(rule, dict) else {}
            found = set()
            if field == "rules":
                found = cwe_candidates_from_props(rule.get("properties"))
                for rel in rule.get("relationships") or []:
                    kinds = set(rel.get("kinds") or ())
                    if kinds & {"equal", "superset"}:
                        if kinds & {"disjoint", "incomparable"}:
                            raise Refused(Code.INVALID_RULE, "contradictory rule relationship kinds")
                        found |= reference_cwes(rel.get("target"), run, cwe_guids)
            rid = rule.get("id") or ""
            named = cwes_from_text(rid, bare=bare) if field == "rules" else set()
            by_position.append(found | named)
            explicit.append(found if rid.strip().isdigit() else by_position[-1])
            ids.append(rule.get("id"))
            guids.append(normalize_guid(rule.get("guid")))
            if rule.get("id") is not None:
                by_id.setdefault(rule["id"], []).append(position)
            if rule.get("guid"):
                by_guid.setdefault(guids[-1], []).append(position)
            by_pair.setdefault((guids[-1], ids[-1]), []).append(position)
            level = (rule.get("defaultConfiguration") or {}).get("level")
            levels.append("warning" if level is None else level)
        entry: dict = {"by_position": by_position, "ids": ids, "guids": guids, "levels": levels, "explicit": explicit}
        for name, groups in (("by_id", by_id), ("by_guid", by_guid), ("by_pair", by_pair)):
            entry[name] = {label: _one_rule(entry, group) for label, group in groups.items()}
        index[key] = entry
    return index


def _one_rule(entry, positions):
    """Pick a stable representative only when the group supplies unanimous CWE evidence."""
    if any(entry["by_position"][p] != entry["by_position"][positions[0]] for p in positions):
        return positions, None, frozenset()
    representative = min(positions, key=lambda p: (entry["ids"][p] or "", entry["guids"][p] or ""))
    # Any agreeing descriptor can independently corroborate a numeric rule ID.
    explicit = entry["explicit"]
    supported = explicit[representative] if len(positions) == 1 else set().union(*(explicit[p] for p in positions))
    return positions, representative, supported


def _rule_matches(result, run, rule_index):
    """Return component, candidate positions, common representative and explicit CWEs."""
    position = _rule_position(result)
    stated = _stated_rule_id(result)
    guid = normalize_guid((result.get("rule") or {}).get("guid"))
    key = _rule_component(result, run)
    entry = rule_index.get(key)
    if entry is None:
        return key, (), None, frozenset()
    if position is not None and position < len(entry["ids"]):
        declared_guid = entry["guids"][position]
        if guid and guid != declared_guid and (declared_guid or guid in entry["by_guid"]):
            raise Refused(Code.INVALID_RULE, "rule guid disagrees with its index or id")
        declared = entry["ids"][position]
        if stated is not None and declared is not None and stated != declared and not stated.startswith(declared + "/"):
            if guid or cwes_from_text(stated):
                raise Refused(Code.INVALID_RULE, "rule id %r disagrees with the selected rule %r" % (stated, declared))
            return key, (), None, frozenset()
        return key, (position,), position, entry["explicit"][position]

    # A stale index prevents borrowing metadata, but cannot excuse conflicting selectors.
    matched = _match_rule_names(entry, stated, guid)
    if position is not None:
        return key, (), None, frozenset()
    return key, *matched


def _match_rule_names(entry, stated, guid):
    has_guid = guid and guid in entry["by_guid"]
    if not stated and has_guid:
        return entry["by_guid"][guid]
    candidate = stated
    while candidate:
        if has_guid:
            match = entry["by_pair"].get((guid, candidate))
        else:
            match = entry["by_id"].get(candidate)
            if match and guid:
                match = entry["by_pair"].get((None, candidate))
                if not match:
                    raise Refused(Code.INVALID_RULE, "rule guid disagrees with its id")
        if match:
            return match
        candidate = candidate.rpartition("/")[0]
    if has_guid:
        anonymous = entry["by_pair"].get((guid, None))
        if anonymous:
            return anonymous
        raise Refused(Code.INVALID_RULE, "rule id %r disagrees with the selected guid" % stated)
    return (), None, frozenset()


def cwe_for_result(result, rule_index, run=None, cwe_guids=None):
    """Combine direct CWE evidence with metadata from the selected rule in this run."""
    if cwe_guids is None:
        cwe_guids = cwe_taxa_by_guid(run)
    key, _, position, explicit = _rule_matches(result, run, rule_index)
    return _resolved_cwes(result, rule_index, run, cwe_guids, key, position, explicit)[0]


def _resolved_cwes(result, rule_index, run, cwe_guids, key, position, explicit):
    """Return all CWEs and the subset supported only by bare numeric rule IDs."""
    out = cwe_candidates_from_props(result.get("properties"))
    for ref in result.get("taxa") or []:
        out |= reference_cwes(ref, run, cwe_guids)
    rid = _stated_rule_id(result) or ""
    bare = key not in (None, _UNRESOLVED) or not _clang_diagnostics(run)
    named = cwes_from_text(rid, bare=bare)
    if not rid.strip().isdigit():
        out |= named
    if position is not None:
        out |= explicit
        named |= rule_index[key]["by_position"][position]
    return out | named, named - out


def names_undeclared_rule(result, run, rule_index):
    """Count unresolved references only when the run actually declares rules."""
    if not any(entry["by_position"] for entry in rule_index.values()):
        return False
    if not _has_rule_reference(result):
        return False
    return _rule_matches(result, run, rule_index)[2] is None


#: SARIF 2.1.0 result kinds that state the tool found no problem (section 3.27.9).
_NO_PROBLEM_KINDS = ("pass", "notApplicable", "informational")


def is_finding(result):
    """Exclude negative, informational, suppressed and absent results. Keep open and review."""
    if not isinstance(result, dict) or result.get("kind") in _NO_PROBLEM_KINDS:
        return False
    if result.get("baselineState") == "absent":
        return False
    for suppression in result.get("suppressions") or []:
        if isinstance(suppression, dict) and suppression.get("status") in (None, "accepted"):
            return False
    return True


def _gcc_source_digest(run, artifact):
    """Native GCC embeds complete C/C++ files in artifact.contents.text.

    Restrict byte reconstruction to ASCII under compatible encodings. Never
    treat a result snippet or a converter's rendering as original source.
    """
    text = (artifact.get("contents") or {}).get("text")
    if not text or run.get("conversion") is not None:
        return None
    driver = ((run.get("tool") or {}).get("driver") or {}).get("name") or ""
    if not (driver.startswith("GNU C") or driver.casefold() in ("gcc", "g++")):
        return None
    language = (artifact.get("sourceLanguage") or "").casefold()
    encoding = artifact.get("encoding") or run.get("defaultEncoding") or "utf-8"
    if language not in ("c", "cpp", "c++", "cplusplus") or encoding.casefold() not in ("ascii", "us-ascii", "utf8", "utf-8"):
        return None
    return hashlib.sha256(text.encode("ascii")).hexdigest() if text.isascii() else None


class _ArtifactMetadata:
    """Resolve run-local file, directory and target evidence without creating findings."""

    def __init__(self, run):
        self.run = run
        self.bases: set[str] = set()
        self.paths: dict[str, None] = {}
        self.bindings: dict[tuple[str, str], None] = {}
        self._digests: dict[int, str] = {}
        self._directory_indices: set[int] = set()
        self._directories: set[tuple[str, ...]] = set()
        for i, artifact in enumerate(run.get("artifacts") or []):
            location = artifact.get("location") or {}
            if location.get("index") not in (None, -1, i):
                raise Refused(Code.INVALID_ARTIFACT, f"inconsistent artifacts[{i}].location.index")
            if artifact.get("parentIndex") is not None:
                continue
            roles = set(artifact.get("roles") or ())
            if roles & {"directory", "repositoryRoot"}:
                if roles & {"resultFile", "tracedFile"}:
                    raise Refused(Code.INVALID_ARTIFACT, f"artifacts[{i}] has conflicting directory and file roles")
                self._directory_indices.add(i)
                if location.get("uri"):
                    uri = self._resolve({**location, "index": i})
                    if uri:
                        self._directories.add(uri_segments(uri))
                continue
            for kind, digest in (artifact.get("hashes") or {}).items():
                if not isinstance(kind, str) or kind.lower() not in ("sha-256", "sha256"):
                    continue
                if not isinstance(digest, str) or not re.fullmatch("[0-9a-fA-F]{64}", digest):
                    raise Refused(Code.INVALID_ARTIFACT, f"artifacts[{i}] has an invalid SHA-256")
                if self._digests.setdefault(i, digest.lower()) != digest.lower():
                    raise Refused(Code.INVALID_ARTIFACT, f"artifacts[{i}] has conflicting SHA-256 values")
            embedded = _gcc_source_digest(run, artifact)
            if embedded and self._digests.setdefault(i, embedded) != embedded:
                raise Refused(Code.SOURCE_HASH_MISMATCH, f"artifacts[{i}] SHA-256 disagrees with its embedded GCC source")
            if location.get("uri"):
                self._note({**location, "index": i}, True, as_file=True)
        # A directory can be declared after a file that uses an alias for the same path.
        if self._directories:
            for uri in self.paths:
                if uri_segments(uri) in self._directories:
                    raise Refused(Code.INVALID_ARTIFACT, f"artifact {uri!r} is declared as both a directory and a file")
        self.artifact_paths = self.paths.copy()
        for step in run.get("threadFlowLocations") or []:
            self._location(step.get("location"), True)

    def _resolve(self, ref):
        try:
            return artifact_uri(ref, self.run)
        except _UnsupportedScheme:
            # Incidental dependencies such as jar: resources have no benchmark path.
            # A location used as a finding is still resolved strictly at attribution.
            return None

    def _note(self, ref, inventory, *, as_file=False):
        if not ref:
            return
        index = ref.get("index")
        if index in self._directory_indices:
            if as_file:
                raise Refused(Code.INVALID_ARTIFACT, f"artifacts[{index}] is a directory and cannot supply a file location")
            if ref.get("uri") or ref.get("uriBaseId") is not None:
                self._resolve(ref)
            return
        uri = None
        if inventory or index in self._digests or (as_file and self._directories):
            uri = self._resolve(ref)
            if not uri:
                return
            if self._directories and uri_segments(uri) in self._directories:
                if as_file:
                    raise Refused(Code.INVALID_ARTIFACT, f"artifact {uri!r} is a directory and cannot supply a file location")
                return
            if inventory:
                self.paths[uri] = None
            if index in self._digests:
                self.bindings[uri, self._digests[index]] = None
        if ref.get("uriBaseId") is not None:
            self.bases.add(ref["uriBaseId"])
        return uri

    def _location(self, loc, inventory, *, as_file=False):
        self._note(((loc or {}).get("physicalLocation") or {}).get("artifactLocation"), inventory, as_file=as_file)

    def observe(self, result, counted):
        target = self._note(result.get("analysisTarget"), True)
        if target:
            self.artifact_paths[target] = None
        for loc in result.get("locations") or []:
            self._location(loc, not counted, as_file=counted)
        for loc in result.get("relatedLocations") or []:
            self._location(loc, True, as_file=counted)
        for flow in result.get("codeFlows") or []:
            for thread in flow.get("threadFlows") or []:
                for step in thread.get("locations") or []:
                    self._location(step.get("location"), not counted, as_file=counted)
                    index = step.get("index")
                    if counted and self._directory_indices and index not in (None, -1):
                        cached = _indexed(self.run.get("threadFlowLocations") or [], index, "threadFlowLocations", Code.INVALID_TRACE)
                        self._location(cached.get("location"), False, as_file=True)


def artifact_hashes(data):
    """Yield each resolved URI and its declared or reconstructed source digest."""
    for context in validated_runs(data):
        yield from context.artifact_hashes


def inventory_paths(data):
    """Inventory is counterevidence for suffix lookups, never a finding."""
    for context in validated_runs(data):
        yield from context.inventory_paths


def unresolved_bases(run, used=None):
    """List referenced bases that the run cannot resolve to absolute URIs."""
    if used is None:
        metadata = _ArtifactMetadata(run)
        for result in run.get("results") or []:
            metadata.observe(result, is_finding(result))
        used = metadata.bases
    out = []
    for base in sorted(used):
        chain = _base_chain(base, run, [])
        if not any(_is_absolute(part) for part in chain):
            out.append(base)
    return out

#!/usr/bin/env python3
"""Score SARIF results against a standalone BenchProctor answer key.

Each case belongs to one folder. Direct locations take precedence over
code flows and related locations. Scoring.md defines the attribution
rules, category averages, flat score and naming precision.
"""

from __future__ import annotations

import argparse
import json
import math
import os
import re
import sys
from collections import defaultdict
from functools import lru_cache
from pathlib import Path

# Isolated Python omits the script directory from the import path.
_SCRIPT_DIR = str(Path(__file__).resolve().parent)
if sys.path[:1] != [_SCRIPT_DIR]:
    sys.path.insert(0, _SCRIPT_DIR)

from shared import SCORER_VERSION
from shared.cwe import CWE_FAMILIES, CWE_PARENTS, names_weakness, naming_score
from shared.errors import FAILURE, OK, Code, Refused, refusals_at
from shared.release import check_count, check_published_classes, csv_cells, published_files, read_text_file, resolve_key, verified_database_copy
from shared.reporting import CommandParser, StoreOnce, input_metadata, json_report, report_header, report_identity, run_main
from shared.sarif_reader import (
    ArtifactScope,
    conflicting_roots,
    has_file_path,
    location_record,
    physical_location,
    read_scan,
    result_locations,
    run_place,
    run_source,
    sarif_from_text,
    scan_files,
    thread_flows,
    uri_segments,
    validated_runs,
)

_CASE_SEG = re.compile(r"(?:benchmark_test_|BenchmarkTest)([0-9]{5,})(?:\..*)?\Z", re.I | re.ASCII)
_CASE_NAME = re.compile(r"BenchmarkTest[0-9]{5,}\Z")

#: How the two answer keys of the applications benchmark begin their column lines.
_APPLICATION_KEYS = ("key,category,vulnerable,cwe,kind", "app_id,archetype,edge_index")
_PROJECT_FILES = frozenset({
    "Cargo.lock", "Cargo.toml", "Gemfile", "Gemfile.lock", "composer.json", "composer.lock",
    "go.mod", "go.sum", "package.json", "pom.xml", "requirements.txt", "tsconfig.json",
})


def check_category(category, cwe, categories, where):
    if not category:
        raise Refused(Code.INVALID_KEY, "%s: empty category" % where)
    if categories.setdefault(category, cwe) != cwe:
        raise Refused(Code.INVALID_KEY, "%s: category %r has conflicting CWEs" % (where, category))


def expected_from_text(text, name="the answer key"):
    """Parse the complete answer key before applying category filters.

    The first four cells identify the case, category, label and CWE.
    The optional fifth cell records the mount form."""
    expected = {}
    comments = []
    categories: dict[str, int] = {}
    for number, line in enumerate(text.lstrip("\ufeff").splitlines(), start=1):
        line = line.strip()
        if not line:
            continue
        if line.startswith("#"):
            comment = line[1:].strip()
            if ",".join(cell.strip().lower() for cell in comment.split(",")).startswith(_APPLICATION_KEYS):
                raise Refused(Code.WRONG_BENCHMARK, "%s is an answer key of the applications benchmark; score it with score_apps.py" % name)
            comments.append(comment)
            continue
        where = "%s line %d" % (name, number)
        parts = csv_cells(line, where)
        if len(parts) < 4:
            raise Refused(Code.INVALID_KEY_LAYOUT, "%s: a case row is name,category,vulnerable,cwe and this one has %d column(s)" % (where, len(parts)))
        case = parts[0]
        if case in expected:
            raise Refused(Code.DUPLICATE_KEY, "the answer key names %s more than once; each case appears once" % case)
        if parts[2].lower() not in ("true", "false"):
            raise Refused(Code.INVALID_LABEL, "%s: the vulnerable column of %s holds %r, not true or false" % (where, case, parts[2]))
        if not (parts[3].isascii() and parts[3].isdigit() and len(parts[3]) <= 9 and int(parts[3])):
            raise Refused(Code.INVALID_KEY, "%s: the CWE of %s is %r, not a CWE number" % (where, case, parts[3]))
        check_category(parts[1], int(parts[3]), categories, where)
        expected[case] = {
            "category": parts[1],
            "vulnerable": parts[2].lower() == "true",
            "cwe": int(parts[3]),
            "mount_form": parts[4] or None if len(parts) > 4 else None,
        }
    for comment in comments:
        check_count(comment, len(expected), name)
    if not expected:
        raise Refused(Code.EMPTY_KEY, "%s holds no case" % name)
    return expected


def load_expected_results(csv_path):
    """The answer key at ``csv_path`` (``expected_from_text``)."""
    return expected_from_text(read_text_file(csv_path), os.path.basename(str(csv_path)))


def case_and_folder(uri):
    """Return a normalized case ID and the directory preceding its path segment.

    Frameworks can put the ID on a directory containing several files.
    Ignore the host part of a network path when searching for the ID."""
    segs = uri_segments(uri)
    start = 3 if segs[:2] == ("", "") else 0
    for i in range(len(segs) - 1, start - 1, -1):
        if segs[i] == "..":
            break
        m = _CASE_SEG.match(segs[i])
        if m:
            if not has_file_path(uri):
                raise Refused(Code.INVALID_URI, "case location %r names a directory, not a file" % uri)
            return "BenchmarkTest" + m.group(1), segs[:i]
    return None, None


def uncredited_naming(cwes, truths):
    """Classify an unmatched finding using parent, other benchmark class, then no class."""
    cwes = set(cwes)
    if any(cwes & set(CWE_PARENTS.get(truth, ())) for truth in truths):
        return "parent"
    if any(cwes & set(members) for members in CWE_FAMILIES.values()):
        return "other_class"
    return "no_class"


def case_evidence(result, run, known, details=None, validate=None, observe=None):
    """Keep the strongest attribution for each case and folder.

    Check case and listed helper roots before applying attribution precedence. A direct
    case location wins across the result. Otherwise a traced step takes
    precedence over a related location for the same case."""
    direct = []
    for i, loc in enumerate(result.get("locations") or []):
        uri, line = physical_location(loc, run)
        if uri:
            direct.append(location_record(loc, uri, line, location=i))
    traces: list[list[dict]] = []
    thread_flows(result, run, traces)
    related = []
    for i, loc in enumerate(result.get("relatedLocations") or []):
        uri, line = physical_location(loc, run)
        if uri:
            related.append(location_record(loc, uri, line, related_location=i))
    evidence = {}

    def identify(position):
        uri = position["resolved_uri"]
        name, root, source = validate(uri) if validate is not None else (*case_and_folder(uri), None)
        if observe is not None and root is not None and (name is None or name in known):
            observe(uri, name, root, source)
        return name, root

    located = [(identify(item), item) for item in direct]
    traced = [(identify(step), step) for thread in traces for step in thread]
    context = [(identify(item), item) for item in related]
    groups = [("direct", located)] if any(case[0] for case, _ in located) else [("code_flow", traced), ("related_only", context)]
    for via, positions in groups:
        for case, position in positions:
            if case[0] in known and case not in evidence:
                evidence[case] = via
                if details is not None:
                    details[case] = position
    return evidence


def _case_path(parts, index):
    identifier, dot, suffix = parts[index].partition(".")
    return parts[:index] + (identifier.lower() + dot + suffix,) + parts[index + 1:]


# A build can preserve the entire source path, including testcode/. In that
# case only a build directory immediately before the source identifies a copy.
_BUILD_DIRECTORY = (
    r"(?:^|/)(?:\.next|\.svelte-kit|\.output|_build|obj|__pycache__"
    r"|(?:dist|build|out)(?:/(?:js|esm|cjs|lib))?"
    r"|build/classes(?:/(?:java|kotlin|groovy|scala)(?:/(?:main|test))?)?"
    r"|target/(?:scala-[^/]+/)?(?:test-)?classes)"
)
_BUILD_ROOT = re.compile(_BUILD_DIRECTORY + r"\Z")
_BUILD_TREE = re.compile(_BUILD_DIRECTORY + "/")


def _build_root(root):
    """Ignore more distant checkout ancestors, such as /dist/checkout/."""
    return bool(root) and _BUILD_ROOT.search("/".join(root)) is not None


def _build_copy(path):
    """Recognize unlisted outputs even when the build preserves a case ID."""
    return ".." not in path and _BUILD_TREE.search("/".join(path)) is not None


def _source_validator(inventory, scope, known):
    """Resolve cases and SHA-256 references through the same published paths."""
    sources = defaultdict(list)
    missing = set(known) if inventory is not None else set()
    for original in inventory or ():
        normalized = original
        owner = None
        for i in range(len(original) - 1, -1, -1):
            match = _CASE_SEG.match(original[i])
            if match:
                owner = "BenchmarkTest" + match.group(1)
                missing.discard(owner)
                normalized = _case_path(original, i)
                break
        sources[normalized[-1]].append((normalized, original, owner))
    if missing:
        examples = ", ".join(sorted(missing)[:5])
        more = f" and {len(missing) - 5} more" if len(missing) > 5 else ""
        raise Refused(Code.UNLISTED_FILE, f"SHASUMS256.txt lists no source for {examples}{more}")

    @lru_cache(maxsize=None)
    def validate(uri, *, evidence=True):
        parts = uri_segments(uri)
        anchored = scope.relative(parts, uri) if scope else None
        name, folder = case_and_folder(uri)
        if inventory is None:
            if name and anchored is not None and ".." in anchored:
                raise Refused(Code.UNLISTED_FILE, "case file %r is absent from this suite" % uri)
            if name:
                path = anchored if anchored is not None else parts
                # Detached keys lack an inventory. A testcode/ boundary still
                # distinguishes dist/testcode from dist/checkout/testcode.
                if anchored is None and "testcode" in path:
                    start = path.index("testcode")
                    if _build_root(path[:start]):
                        return None, None, None
                    path = path[start:]
                if _build_copy(path):
                    return None, None, None
            return name, folder, None
        if not parts:
            return None, None, None
        reported = parts
        if name:
            parts = _case_path(parts, len(folder))
        relative = parts[len(parts) - len(anchored):] if anchored is not None else parts
        matches = []
        for normalized, original, owner in sources.get(parts[-1], ()):
            if anchored is not None:
                matched = relative == normalized and ".." not in relative
            else:
                matched = parts[-len(normalized):] == normalized or (
                    parts[0] and ".." not in parts and normalized[-len(parts):] == parts)
            if matched:
                matches.append((original, owner))
        # A complete listed path outranks a shorter suffix. A shared basename
        # alone provides no basis for choosing between longer listed paths.
        if len(matches) > 1:
            width = max((len(path) for path, _ in matches if len(path) <= len(parts)), default=0)
            if width:
                matches = [entry for entry in matches if len(entry[0]) == width]
        if name and not matches and _build_copy(relative):
            return None, None, None
        if len(matches) != 1:
            if name and evidence:
                raise Refused(Code.UNLISTED_FILE, "case file %r is ambiguous or absent from this suite. Preserve testcode/ in absolute paths, or export a unique relative path" % uri)
            return None, None, None
        source, owner = matches[0]
        root = reported[:-len(source)]
        if len(source) == 1 and root and anchored is None and source[0] in _PROJECT_FILES:
            # A dependency's package.json cannot identify the suite checkout.
            return None, None, None
        if anchored is None and _build_root(root):
            return None, None, None
        if name != owner:
            # A case-shaped checkout parent cannot turn a helper into a case.
            name = None
        if root and scope:
            parent = (root[-1].casefold(),)
            if parent != scope.folder[-1:] and parent in scope.others:
                raise Refused(Code.WRONG_BENCHMARK, "case file %r names another suite" % uri)
        return name, root, source

    return validate


def read_detections(expected, sarif, match_mode="cwe", fired=None, all_cases=None, inventory=None, scope=None):
    """Return flagged cases, their naming scores, observed folders and accounting.

    Validate paths against the full key even when scoring a subset. Each
    result counts once in the scan totals but may supply evidence to several
    cases. A caller requesting detailed evidence passes an empty fired map."""
    if match_mode not in ("cwe", "filename"):
        raise Refused(Code.INVALID_SCOPE, "unknown match mode %r" % match_mode)
    test_cwes = {name: info["cwe"] for name, info in expected.items()}
    known = all_cases if all_cases is not None else test_cwes
    validate = _source_validator(inventory, scope, known)
    detected = set()
    labels: dict[str, set[int]] = defaultdict(set)
    folders: dict[tuple, set[str]] = defaultdict(set)

    contexts = validated_runs(sarif)
    artifacts = ArtifactScope(scope, contexts)

    def observe(uri, name, folder, source):
        artifacts.check(uri, source)
        root = scope.canonical_root(folder, full_path=uri_segments(uri)) if scope is not None else folder
        cases = folders[root]
        if name is not None:
            cases.add(name)

    results = findings = on_case = on_case_traced = misclassed = no_cwe = 0
    unlocated = outside_scope = hashes_checked = duplicate_credits = 0
    database_copy = None
    attribution = {"direct": 0, "code_flow": 0, "related_only": 0}
    misclassed_by = {"parent": 0, "other_class": 0, "no_class": 0}
    off_case: dict = defaultdict(int)
    for number, context in enumerate(contexts):
        run = context.run
        place = run_place(sarif, number)
        if inventory is not None:
            for uri, digest in context.artifact_hashes:
                if uri in artifacts.foreign:
                    continue
                with refusals_at(place):
                    _, _, source = validate(uri, evidence=False)
                    if source is None:
                        continue
                    if inventory[source] != digest:
                        is_database = source == ("compile_commands.json",)
                        if is_database and database_copy is None and verified_database_copy(scope, digest, inventory[source]):
                            database_copy = digest
                        if not is_database or database_copy != digest:
                            raise Refused(Code.SOURCE_HASH_MISMATCH, f"artifact SHA-256 for {uri!r} differs from {'/'.join(source)!r} in this suite")
                    hashes_checked += 1
        results += len(run["results"])
        findings += len(context.findings)
        for at, result, rule, finding_cwes in context.findings:
            with refusals_at("%s.results[%d]" % (place, at)):
                no_cwe += not finding_cwes
                details: dict[tuple, dict] = {}
                evidence = case_evidence(result, run, known, details, validate, observe)
                cases: dict[str, tuple] = {}
                for name, folder in evidence:
                    if name in test_cwes:
                        cases.setdefault(name, folder)
                if evidence:
                    on_case += 1
                    on_case_traced += "direct" not in evidence.values()
                    if not cases:
                        outside_scope += 1
                        continue
                credited = False
                for name, folder in cases.items():
                    truth = test_cwes[name]
                    source = evidence[name, folder]
                    attribution[source] += 1
                    labels[name] |= finding_cwes
                    matches = match_mode == "filename" or names_weakness(finding_cwes, truth)
                    if fired is not None:
                        record = fired.setdefault(name, {"rules": set(), "cwes": set(), "evidence": []})
                        if rule is not None:
                            record["rules"].add(str(rule))
                        record["cwes"].update(finding_cwes)
                        record["evidence"].append({"rule": rule, "cwes": sorted(finding_cwes), "source": source, "credited": matches,
                                                   **run_source(sarif, number), "result": at, "at": details[name, folder]})
                    if matches:
                        duplicate_credits += name in detected
                        detected.add(name)
                        credited = True
                if cases:
                    if not credited and match_mode == "cwe":
                        misclassed += 1
                        misclassed_by[uncredited_naming(finding_cwes, [test_cwes[name] for name in cases])] += 1
                    continue
                own = result_locations(result, run)
                if own:
                    name, folder = case_and_folder(own[0][0])
                    off_case[folder if folder is not None else uri_segments(own[0][0])[:-1]] += 1
                else:
                    unlocated += 1
    stats = {"artifact_hashes_checked": hashes_checked, "excluded_cases": len(known) - len(expected),
             "duplicate_credits": duplicate_credits, "results": results, "findings": findings, "on_case": on_case,
             "on_case_traced": on_case_traced, "off_case": dict(off_case),
             "unlocated": unlocated, "out_of_scope_on_case": outside_scope, "in_scope_attributions": attribution,
             "misclassed": misclassed, "misclassed_by": misclassed_by, "no_cwe": no_cwe}
    if database_copy is not None:
        stats["compile_database_sha256"] = database_copy
    # Reading each finding alone would let one result per class pass for precise naming.
    naming = {name: naming_score(labels[name], test_cwes[name]) for name in detected}
    return detected, naming, folders, stats


def case_results(expected, detected, fired):
    """Include uncredited evidence so a caller can distinguish a wrong class from a missed file."""
    rows = []
    for name in sorted(expected):
        info, record = expected[name], fired.get(name) or {"rules": set(), "cwes": set()}
        rows.append({
            "test": name,
            "category": info["category"],
            "vulnerable": info["vulnerable"],
            "cwe": info["cwe"],
            "detected": name in detected,
            "rules": sorted(record["rules"]),
            "cwes": sorted(record["cwes"]),
            "evidence": record.get("evidence", []),
        })
    return rows


def label_counts(expected, per_cat):
    """The key's vulnerable and safe totals beside the confusion counts that must add up
    to them, TP + FN to the vulnerable cases and FP + TN to the safe ones."""
    sums = {k: sum(c[k] for c in per_cat.values()) for k in ("tp", "fn", "fp", "tn")}
    vulnerable = sum(1 for info in expected.values() if info["vulnerable"])
    safe = len(expected) - vulnerable
    return {**sums, "vulnerable": vulnerable, "safe": safe,
            "consistent": sums["tp"] + sums["fn"] == vulnerable and sums["fp"] + sums["tn"] == safe}


def json_accounting(stats):
    """``read_detections``' accounting as JSON can hold it: ``off_case`` is keyed by a
    folder's path segments, a tuple, so the report lists it as folder and count."""
    return {**stats, "off_case": [
        {"folder": "/".join(folder) or ".", "count": n}
        for folder, n in sorted(stats["off_case"].items())
    ]}


def mixed_folders(folders):
    """Describe incompatible roots reached by the same answer key."""
    conflict = conflicting_roots(folders)
    if conflict:
        return (
            "the SARIF reaches this suite's sources under more than one folder (%s and %s); "
            "test names restart in every folder, so scan one folder and score it against that "
            "folder's answer key" % tuple("/".join(p) or "." for p in conflict)
        )
    return None


def compute_scores(expected, detected, naming=None):
    """Compute per-category scores, and naming precision over each category's
    true positives."""
    naming = naming or {}
    categories = sorted(set(e["category"] for e in expected.values()))

    per_cat = {}
    for cat in categories:
        tests = {k: v for k, v in expected.items() if v["category"] == cat}
        tp = fp = fn = tn = 0
        named = []
        for name, info in tests.items():
            is_detected = name in detected
            if info["vulnerable"] and is_detected:
                tp += 1
                named.append(naming.get(name, 0.0))
            elif info["vulnerable"] and not is_detected:
                fn += 1
            elif not info["vulnerable"] and is_detected:
                fp += 1
            else:
                tn += 1

        total_real = tp + fn
        total_safe = fp + tn
        tpr = tp / total_real if total_real > 0 else None
        fpr = fp / total_safe if total_safe > 0 else None
        score = tpr - fpr if (tpr is not None and fpr is not None) else None

        cwe = list(tests.values())[0]["cwe"] if tests else 0
        per_cat[cat] = {
            "cwe": cwe,
            "tp": tp,
            "fp": fp,
            "fn": fn,
            "tn": tn,
            "tpr": tpr,
            "fpr": fpr,
            "score": score,
            "one_sided": tpr is None or fpr is None,
            "naming": math.fsum(named) / len(named) if named else None,
        }

    return per_cat


def flat_scores(per_cat):
    """Pool counts across categories. An empty denominator leaves the rate undefined."""
    t = {k: sum(s[k] for s in per_cat.values()) for k in ("tp", "fp", "fn", "tn")}
    total_real = t["tp"] + t["fn"]
    total_safe = t["fp"] + t["tn"]
    tpr = t["tp"] / total_real if total_real > 0 else None
    fpr = t["fp"] / total_safe if total_safe > 0 else None
    return dict(t, tpr=tpr, fpr=fpr, score=tpr - fpr if tpr is not None and fpr is not None else None)


def averaged_scores(per_cat):
    """Average rates across categories containing both vulnerable and safe cases."""
    rated = [s for s in per_cat.values() if not s["one_sided"]]
    n = len(rated)
    if not n:
        return {"tpr": None, "fpr": None, "score": None, "categories": 0}
    tpr = sum(s["tpr"] for s in rated) / n
    fpr = sum(s["fpr"] for s in rated) / n
    return {"tpr": tpr, "fpr": fpr, "score": tpr - fpr, "categories": n}


def naming_precision(per_cat):
    """(mean naming score over every true positive, the number of them)."""
    total = sum((s["naming"] or 0.0) * s["tp"] for s in per_cat.values())
    count = sum(s["tp"] for s in per_cat.values() if s["naming"] is not None)
    return (total / count if count else None), count


def mount_form_rates(expected, detected):
    """{form: {vulnerable, tp, tpr, safe, fp, fpr}} over the cases whose answer-key
    row names a mount form; empty when the folder wires every case one way."""
    rows: dict[str, dict] = defaultdict(lambda: {"vulnerable": 0, "tp": 0, "safe": 0, "fp": 0})
    for name, e in expected.items():
        if not e.get("mount_form"):
            continue
        row = rows[e["mount_form"]]
        if e["vulnerable"]:
            row["vulnerable"] += 1
            row["tp"] += name in detected
        else:
            row["safe"] += 1
            row["fp"] += name in detected
    if len(rows) < 2:
        return {}
    for row in rows.values():
        row["tpr"] = row["tp"] / row["vulnerable"] if row["vulnerable"] else None
        row["fpr"] = row["fp"] / row["safe"] if row["safe"] else None
    return dict(sorted(rows.items()))


def print_mount_forms(rates):
    """Print the rates per mount form."""
    header = "%-34s %5s %5s %7s %5s %5s %7s" % ("Mount form", "Vuln", "TP", "TPR", "Safe", "FP", "FPR")
    print(header)
    print("-" * len(header))
    for form, r in rates.items():
        print("%-34s %5d %5d %7s %5d %5d %7s" % (form, r["vulnerable"], r["tp"], _pct(r["tpr"]), r["safe"], r["fp"], _pct(r["fpr"])))
    print("Differences in recall can reflect class mix or scan coverage.")
    print()


def _pct(x, signed=False):
    """A rate as a percent, or 'n/a' when the denominator is zero."""
    if x is None:
        return "n/a"
    return ("%+.1f%%" if signed else "%.1f%%") % (x * 100)


def print_scores(report):
    """Display each category once. Macro rates exclude one-sided categories."""
    categories = report["categories"]
    naming = report["naming_precision"]
    width = max(16, max(map(len, categories)))
    layout = "%-*s %4s %4s %4s %4s %4s %7s %7s %7s"
    header = layout % (width, "Category", "CWE", "TP", "FP", "FN", "TN", "TPR", "FPR", "J")
    if naming is not None:
        header += "  Naming"
    print(header)
    print("-" * len(header))

    def row(label, values):
        counts = [values.get(cell, "") for cell in ("tp", "fp", "fn", "tn")]
        line = layout % (width, label, values.get("cwe", ""), *counts,
                         _pct(values["tpr"]), _pct(values["fpr"]), _pct(values["score"], signed=True))
        if naming is not None and "naming" in values:
            value = values["naming"]
            line += "     n/a" if value is None else f"  {value:6.3f}"
        print(line)

    for category, values in sorted(categories.items()):
        row(category, values)
    print("-" * len(header))
    row("Flat", report["flat"])
    row("Macro", report["category_averaged"])
    excluded = sorted(cat for cat, values in categories.items() if values["one_sided"])
    if excluded:
        print("Left out of the macro average (one label only): " + ", ".join(excluded))
    if naming is not None:
        print("Naming is 1/k on a true positive whose findings name k benchmark classes.")
    print()


def _category_list(values):
    categories = [c.strip() for value in values for c in value.split(",")]
    if "" in categories:
        raise Refused(Code.INVALID_SCOPE, "empty category in the declared scope")
    return categories


def apply_scope(expected, include, skip):
    """Keep only the categories a tool declares in scope. Returns the scoped
    answer key and the sorted list of categories left out."""
    known = sorted({e["category"] for e in expected.values()})
    unknown = sorted((set(include) | set(skip)) - set(known))
    if unknown:
        raise Refused(Code.INVALID_SCOPE, "not a category in this answer key: %s (categories here: %s)" % (", ".join(unknown), ", ".join(known)))
    keep = set(include) if include else set(known)
    keep -= set(skip)
    if not keep:
        raise Refused(Code.INVALID_SCOPE, "the declared scope leaves no category to score")
    scoped = {name: e for name, e in expected.items() if e["category"] in keep}
    return scoped, sorted(set(known) - keep)


def print_summary(expected, detected, per_cat, out_of_scope=(), naming_shown=True, stats=None):
    """Print detection summary."""
    total_tests = len(expected)
    total_detected = len(detected & set(expected.keys()))
    total_vuln = sum(1 for e in expected.values() if e["vulnerable"])
    total_safe = total_tests - total_vuln
    flat = flat_scores(per_cat)
    avg = averaged_scores(per_cat)

    print("=" * 78)
    print("SUMMARY")
    print("=" * 78)
    print()
    print("  Total test cases:       %d (%d vulnerable, %d safe)" % (total_tests, total_vuln, total_safe))
    print("  Match mode:             %s" % ("CWE family" if naming_shown else "filename only"))
    if stats is not None:
        print("  Cases outside scope:    %d" % stats["excluded_cases"])
        print("  Repeat matches:         %d" % stats["duplicate_credits"])
    print("  Cases flagged:          %d (TP %d, FP %d)" % (total_detected, flat["tp"], flat["fp"]))
    if stats is not None:
        print("  SARIF results read:     %d (%d findings after filtering)" % (stats["results"], stats["findings"]))
        if stats.get("no_cwe"):
            print("  Findings naming no CWE: %d of %d" % (stats["no_cwe"], stats["findings"]))
            if stats["no_cwe"] == stats["findings"] and naming_shown:
                print("    No finding of this scan names a CWE, so matching by CWE credits none of them.")
                print("    --match-mode filename scores a tool that emits no CWE by file alone.")
        print("  Findings on a case:     %d  (off case: %d, unlocated: %d)" % (stats["on_case"], sum(stats["off_case"].values()), stats["unlocated"]))
        if stats["out_of_scope_on_case"]:
            print("    %d reached only cases outside the scoring scope" % stats["out_of_scope_on_case"])
        if stats.get("accepted_no_case_findings"):
            print("    Scored because --accept-no-case-findings says this scan covered the key's")
            print("    folder: none of its findings is on a case.")
        if stats.get("on_case_traced"):
            print("  Indirect findings:      %d via code flows or related locations" % stats["on_case_traced"])
        if stats.get("misclassed"):
            print("  CWE mismatches:         %d (see --json for case evidence)" % stats["misclassed"])
            for kind, text in (("parent", "named a parent CWE"), ("other_class", "named another benchmark class"), ("no_class", "named no benchmark class")):
                if (stats.get("misclassed_by") or {}).get(kind):
                    print("    %d %s" % (stats["misclassed_by"][kind], text))
    if out_of_scope:
        print("  Declared out of scope:  %s" % ", ".join(out_of_scope))
        print("  Scope:                  %d categories scored, %d left out by the tool" % (len({e["category"] for e in expected.values()}), len(out_of_scope)))
    print()
    print("  Flat Score:             %s" % _pct(flat["score"], signed=True))
    print("  Category-Averaged:      %s (macro-averaged)" % _pct(avg["score"], signed=True))
    if naming_shown:
        overall, count = naming_precision(per_cat)
        print("  Naming precision:       %s over %d true positives" % ("n/a" if overall is None else "%.3f" % overall, count))
    print()
    print("  J = TPR - FPR. No measured discrimination when J = 0%.")
    print()


def scan_detections(expected, sarif, match_mode="cwe", fired=None, accept_no_case_findings=False, all_cases=None, inventory=None, scope=None):
    """Check suite boundaries and handle the explicit coverage override."""
    detected, naming, folders, stats = read_detections(expected, sarif, match_mode=match_mode, fired=fired, all_cases=all_cases, inventory=inventory, scope=scope)
    problem = mixed_folders(folders)
    if problem:
        raise Refused(Code.MIXED_ROOTS, problem)
    stats["accepted_no_case_findings"] = False
    if stats["findings"] and stats["on_case"] == 0:
        if not accept_no_case_findings:
            under = "; ".join("%d under %s" % (n, "/".join(folder) or ".") for folder, n in sorted(stats["off_case"].items()))
            if stats["unlocated"]:
                under = (under + "; " if under else "") + "%d without a physical URI" % stats["unlocated"]
            raise Refused(
                Code.NO_CASE_FINDINGS,
                "the SARIF has %d finding(s), none on a case this answer key names (%s). "
                "Scan the folder that holds this key's testcode/ and score against this key. "
                "If this scan did cover that folder and the tool found nothing on its cases, add --accept-no-case-findings." % (stats["findings"], under)
            )
        stats["accepted_no_case_findings"] = True
    return detected, naming, stats


def score_files(sarif_paths, csv_path, match_mode="cwe", include=(), skip=(), accept_no_case_findings=False):
    """Score one suite and return the JSON report plus the inputs for text rendering."""
    records: dict[str, dict] = {}
    csv_path = resolve_key(csv_path)
    full = expected_from_text(read_text_file(csv_path, records, "answer key"), csv_path.name)
    inventory, scope = published_files({"answer key": csv_path}, records)
    if inventory is not None:
        check_published_classes(row["cwe"] for row in full.values())
    expected, out_of_scope = apply_scope(full, include, skip)
    unnamed = sorted(name for name in full if not _CASE_NAME.match(name))
    if unnamed:
        raise Refused(Code.INVALID_KEY, "%d cases in this answer key are not named BenchmarkTestNNNNN, so no file can be matched to them: %s" % (len(unnamed), ", ".join(unnamed[:5])))
    files = scan_files([sarif_paths] if isinstance(sarif_paths, (str, os.PathLike)) else sarif_paths)
    sarif = read_scan(files, records)

    fired: dict[str, dict] = {}
    detected, naming, stats = scan_detections(expected, sarif, match_mode, fired, accept_no_case_findings, full, inventory, scope)
    hashes_checked = stats.pop("artifact_hashes_checked")
    database_copy = stats.pop("compile_database_sha256", None)
    supported = {name for name, record in fired.items() if any(
        item["credited"] and item["source"] != "related_only" for item in record["evidence"]
    )}
    without_related = compute_scores(expected, supported)
    per_cat = compute_scores(expected, detected, naming)
    naming_shown = match_mode != "filename"
    if not naming_shown:
        for category in per_cat.values():
            category["naming"] = None
    overall, count = naming_precision(per_cat)
    report = {
        **report_identity(__file__, SCORER_VERSION),
        "inputs": {
            **input_metadata(records, sarif, csv_path.name),
            "benchmark_id": "/".join(scope.folder) if scope is not None else None,
            "source_check": "SHASUMS256.txt" if inventory is not None else "key only",
            "artifact_hashes_checked": hashes_checked,
            "compile_database_sha256": database_copy,
        },
        "match_mode": match_mode,
        "out_of_scope": list(out_of_scope),
        "categories": per_cat,
        "category_averaged": averaged_scores(per_cat),
        "flat": flat_scores(per_cat),
        "without_related_only": {"flat": flat_scores(without_related), "category_averaged": averaged_scores(without_related)},
        "naming_precision": {"value": overall, "detections": count} if naming_shown else None,
        "mount_forms": mount_form_rates(expected, detected) or None,
        "accounting": json_accounting(stats),
        "counts": label_counts(expected, per_cat),
        "cases": case_results(expected, detected, fired),
    }
    return report, (expected, detected, stats)


def print_report(report, expected, detected, stats):
    """The text report of ``score_files``."""
    per_cat = report["categories"]
    naming_shown = report["naming_precision"] is not None
    for line in report_header(report):
        print(line)
    print()
    print_scores(report)
    if report["mount_forms"]:
        print_mount_forms(report["mount_forms"])
    print_summary(expected, detected, per_cat, report["out_of_scope"], naming_shown, stats)


_SELFTEST_KEY = """# test name,category,real vulnerability,CWE
BenchmarkTest00001,sqli,true,89
BenchmarkTest00002,sqli,false,89
BenchmarkTest00003,xss,true,79
BenchmarkTest00004,xss,false,79
"""


def run_selftest():
    """Check perfect, empty and partial results and malformed input."""
    failures = []
    expected = expected_from_text(_SELFTEST_KEY)

    def scored(*cases):
        results = [
            {"ruleId": "CWE-%d" % cwe, "locations": [{"physicalLocation": {"artifactLocation": {"uri": "testcode/BenchmarkTest%05d.java" % number}, "region": {"startLine": 3}}}]}
            for number, cwe in cases
        ]
        sarif = sarif_from_text(json.dumps({"version": "2.1.0", "runs": [{"tool": {"driver": {"name": "selftest"}}, "results": results}]}))
        detected, naming, _folders, _stats = read_detections(expected, sarif)
        per_cat = compute_scores(expected, detected, naming)
        return averaged_scores(per_cat)["score"], flat_scores(per_cat)

    for label, cases, want_macro, want_counts in (
        ("a tool right about every case", ((1, 89), (3, 79)), 1.0, (2, 0, 0, 2)),
        ("a tool that reports nothing", (), 0.0, (0, 0, 2, 2)),
        ("a tool that also flags one safe case", ((1, 89), (2, 89), (3, 79)), 0.5, (2, 1, 0, 1)),
        ("a tool that names another class", ((1, 79), (3, 79)), 0.5, (1, 0, 1, 2)),
    ):
        macro, flat = scored(*cases)
        counts = (flat["tp"], flat["fp"], flat["fn"], flat["tn"])
        if macro is None or abs(macro - want_macro) > 1e-9 or counts != want_counts:
            failures.append("%s scored %s with TP, FP, FN, TN %s; expected %s with %s" % (label, macro, counts, want_macro, want_counts))
    for text in ("{}", '{"version": "1.0.0", "runs": []}', "not json"):
        try:
            sarif_from_text(text)
            failures.append("a file that is not SARIF 2.1.0 was read: %s" % text)
        except Refused:
            pass

    if failures:
        print("SELFTEST FAILED")
        for f in failures:
            print("  -", f)
        return FAILURE
    print("SELFTEST PASSED")
    return OK


def main(argv=None):
    return run_main(_main, argv, "score_standalone.py")


def _main(argv):
    parser = CommandParser(
        prog="score_standalone.py",
        allow_abbrev=False,
        usage="score_standalone.py SARIF [SARIF ...] expectedresults.csv [options]\n       score_standalone.py --selftest",
        description="Score a SAST tool's SARIF output against one folder of BenchProctor standalone cases.",
        epilog=(
            "examples:\n"
            "  python scripts/score_standalone.py results.sarif Benchmarks/standalone/java/spring/expectedresults-<version>.csv\n"
            "  python scripts/score_standalone.py results.sarif Benchmarks/standalone/c/standalone/expectedresults-<version>.csv \\\n"
            "      --categories null_deref,use_after_free,buffer_overflow\n"
            "  python scripts/score_standalone.py sarif_folder/ Benchmarks/standalone/c/standalone/expectedresults-<version>.csv\n"
            "\n"
            "exit status: 0 success, 1 failed self-test or closed output pipe, 2 refused input or command line."
        ),
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument("paths", nargs="*", metavar="SARIF ... expectedresults.csv",
                        help="the tool's SARIF 2.1.0 output, as one file, several files or a folder of them (their runs are one scan), then the answer key shipped next to the suite's testcode/")
    parser.add_argument("--match-mode", choices=("cwe", "filename"), action=StoreOnce, help="cwe (default): a finding must name the test's weakness; filename: any finding on the file counts (no CWE check)")
    parser.add_argument("--categories", action="append", default=[], metavar="A,B", help="score only these categories (the tool's declared scope)")
    parser.add_argument("--skip-categories", action="append", default=[], metavar="X,Y", help="leave these categories out (declared out of scope)")
    parser.add_argument("--accept-no-case-findings", action="store_true",
                        help="score a scan that has findings but none on a case of this key, as a tool that detected nothing. Without it such a scan is refused, because it usually covered another folder; give it only when the scan did cover the key's folder")
    parser.add_argument("--json", action="store_true", help="print the report as JSON")
    parser.add_argument("--selftest", action="store_true", help="run the built-in checks and exit")
    args = parser.parse_intermixed_args(argv)

    if args.selftest:
        return run_selftest()
    if len(args.paths) < 2:
        parser.error("a SARIF file and an answer key are required, for example: score_standalone.py results.sarif Benchmarks/standalone/java/spring/expectedresults-<version>.csv")
    # The answer key is the one .csv, wherever it was put.
    keys = [n for n, path in enumerate(args.paths) if path.lower().endswith(".csv")]
    if len(keys) != 1:
        parser.error("give exactly one CSV answer key" if keys else
                     "no answer key: give the expectedresults-<version>.csv shipped next to the suite's testcode/")
    key = keys[0]
    report, (expected, detected, stats) = score_files(
        args.paths[:key] + args.paths[key + 1:], args.paths[key], args.match_mode or "cwe",
        _category_list(args.categories), _category_list(args.skip_categories),
        accept_no_case_findings=args.accept_no_case_findings,
    )
    if args.json:
        print(json_report(report, sort_keys=True))
    else:
        print_report(report, expected, detected, stats)
    return OK


if __name__ == "__main__":
    raise SystemExit(main())

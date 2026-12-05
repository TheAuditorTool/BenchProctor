#!/usr/bin/env python3
"""Score a SAST tool's SARIF output against the BenchProctor SAST Benchmark.

Usage:
    python score_sarif.py <tool_output.sarif> <expectedresults.csv>
        [--categories a,b,...] [--skip-categories x,y,...] [--match-mode cwe|filename] [--json]
    python score_sarif.py --selftest

Accepts any SARIF 2.1.0 file. A test case is one file (benchmark_test_00042.go,
BenchmarkTest00042.java). By default a case is "detected" when the tool
reported a finding on its file whose CWEs name the case's weakness: the case's
CWE, or a narrower form of it in MITRE's CWE hierarchy (CWE_FAMILIES below). A
finding carries every CWE its result names: in the ruleId, in the result's or
its rule's properties and tags, or in the CWE taxonomy. --match-mode filename
drops the CWE check, so any finding on the file counts; it rewards
over-flagging, so use it only for a tool that emits no CWE. A result whose
kind says there is no problem (pass, notApplicable, informational), a
suppressed result and a baseline result the scan no longer finds are not
findings.

Two scoring methods are computed:

  Category-Averaged (macro-averaged):
    1. Compute TPR and FPR independently for each category
    2. Average all category TPRs for overall TPR
    3. Average all category FPRs for overall FPR
    4. Score = averaged_TPR - averaged_FPR
    This prevents large categories from dominating small ones.

  Flat Aggregate (for comparison):
    Sum all TP/FP/FN/TN across all tests, compute global TPR and FPR.

Beside the score, never folded into it: naming precision, how precisely the
detections named their weakness. A detection whose finding names the case's
class and no other benchmark class scores 1.0; one naming k classes, the right
one among them, scores 1/k. A tool that tags every rule with every CWE detects
as often as one that names one CWE, and this number tells the two apart.

Also beside the score: the rates per mount form, when the answer key names how
each case is wired into its folder's router (its fifth column). A tool that does
not follow one way of wiring misses every case wired that way, and this table
shows it instead of leaving it hidden inside the detection score.

A tool can declare its scope: --categories scores only the listed categories,
and --skip-categories leaves the listed ones out. The report prints the scope
it was scored under, so a scoped score is never mistaken for a full one.

One SARIF file scores one folder: test names restart in every folder, so a
SARIF that reaches this answer key's cases under two different folders (a scan
of a whole language at once) is refused.

Zero external dependencies -- stdlib only.
"""

import hashlib
import json
import os
import re
import sys
import urllib.parse
from collections import defaultdict

SCORER_VERSION = "2.0"

_CASE_SEG = re.compile(r"(?:benchmark_test_|BenchmarkTest)(\d{5,})(?:\..*)?$")
_CASE_NAME = re.compile(r"BenchmarkTest\d{5,}$")


def load_expected_results(csv_path):
    """Load ground truth CSV into {test_name: {category, vulnerable, cwe, mount_form}}.
    The fifth column, when there is one, is the case's mount form (None without it);
    columns after it are read by nothing here, so a longer answer key still loads."""
    expected = {}
    with open(csv_path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            parts = line.split(",")
            if len(parts) < 4:
                continue
            name = parts[0].strip()
            if name in expected:
                raise SystemExit("score_sarif.py: error: the answer key names %s more than once; each case appears once" % name)
            expected[name] = {
                "category": parts[1].strip(),
                "vulnerable": parts[2].strip().lower() == "true",
                "cwe": int(parts[3].strip()),
                "mount_form": parts[4].strip() or None if len(parts) > 4 else None,
            }
    return expected


def _uri_segments(uri):
    p = str(uri or "").replace("\\", "/")
    if p.lower().startswith("file:"):
        p = p[5:]
    p = urllib.parse.unquote(p)
    return tuple(s for s in p.split("/") if s and s != ".")


def case_and_folder(uri):
    """(BenchmarkTestNNNNN, the folder segments before the case segment) a SARIF URI
    names, or (None, None).

    The case id is the file stem for a flat case (testcode/benchmark_test_00001.go,
    testcode/BenchmarkTest00001.java) and a directory for a framework that routes one
    case per folder (app/api/benchmark_test_00001/route.ts,
    src/routes/benchmark_test_00001/+server.ts, benchmark_test_00001/Dockerfile), under
    any folder and with either separator. The folder is the segments before the case
    segment, so two cases that each own a directory still share one folder."""
    segs = _uri_segments(uri)
    for i in range(len(segs) - 1, -1, -1):
        m = _CASE_SEG.match(segs[i])
        if m:
            return "BenchmarkTest" + m.group(1), segs[:i]
    return None, None


def extract_test_name_from_uri(uri):
    """The case a SARIF URI names, or None. See case_and_folder."""
    return case_and_folder(uri)[0]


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


def read_detections(expected, sarif, match_mode="cwe"):
    """(detected cases, best naming score per detected case, case names by the folder
    they were reported under, an accounting of every finding read).

    The accounting tells a tool that found nothing apart from one whose paths never
    reached a case file: ``results`` SARIF results seen, ``findings`` of them that are
    findings, ``on_case`` findings that landed on a case this key names, ``off_case``
    findings that landed on no such case (counted by the folder they were under), and
    ``misclassed`` findings on a case file whose CWEs name another benchmark class."""
    test_cwes = {name: info["cwe"] for name, info in expected.items()}
    detected = set()
    naming = {}
    folders = defaultdict(set)
    results = findings = on_case = misclassed = 0
    off_case: dict = defaultdict(int)
    for run in sarif.get("runs") or []:
        rule_cwe_index = build_rule_cwe_index({"runs": [run]})
        cwe_guids = cwe_taxa_by_guid(run)
        for result in run.get("results") or []:
            results += 1
            if not is_finding(result):
                continue
            findings += 1
            finding_cwes = cwe_for_result(result, rule_cwe_index, run, cwe_guids)
            hit_a_case = credited = False
            off_folder = None
            for uri, _line in result_locations(result, run):
                name, folder = case_and_folder(uri)
                if name and name in test_cwes:
                    hit_a_case = True
                    folders[folder].add(name)
                    truth = test_cwes[name]
                    if match_mode == "filename" or names_weakness(finding_cwes, truth):
                        detected.add(name)
                        naming[name] = max(naming.get(name, 0.0), naming_score(finding_cwes, truth))
                        credited = True
                elif off_folder is None:
                    off_folder = folder if folder is not None else _uri_segments(uri)[:-1]
            if hit_a_case:
                on_case += 1
                if not credited and match_mode == "cwe":
                    misclassed += 1
            elif off_folder is not None:
                off_case[off_folder] += 1
    stats = {"results": results, "findings": findings, "on_case": on_case, "off_case": dict(off_case), "misclassed": misclassed}
    return detected, naming, folders, stats


def mixed_folders(folders):
    """A message when the SARIF reaches the answer key's cases under two folders
    that are not one folder written two ways (an absolute path against a relative
    one), else None. Test names restart in every folder, so such a SARIF mixes
    other folders' files into this one's score."""
    distinct = sorted(folders, key=len)
    for i, shorter in enumerate(distinct):
        for longer in distinct[i + 1 :]:
            if longer[len(longer) - len(shorter) :] != shorter:
                return (
                    "the SARIF reaches this answer key's cases under more than one folder (%s and %s); "
                    "test names restart in every folder, so scan one folder and score it against that "
                    "folder's answer key" % ("/".join(shorter) or ".", "/".join(longer) or ".")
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
            "naming": sum(named) / len(named) if named else None,
        }

    return per_cat


def flat_scores(per_cat):
    t = {k: sum(s[k] for s in per_cat.values()) for k in ("tp", "fp", "fn", "tn")}
    total_real = t["tp"] + t["fn"]
    total_safe = t["fp"] + t["tn"]
    tpr = t["tp"] / total_real if total_real > 0 else 0.0
    fpr = t["fp"] / total_safe if total_safe > 0 else 0.0
    return dict(t, tpr=tpr, fpr=fpr, score=tpr - fpr)


def averaged_scores(per_cat):
    """Macro average over the categories that carry both a vulnerable and a safe case.
    A one-sided category has no defined TPR or FPR, so it is left out rather than
    folded in as a 0 that would drag the average up or down."""
    rated = [s for s in per_cat.values() if not s["one_sided"]]
    n = len(rated)
    tpr = sum(s["tpr"] for s in rated) / n if n else 0.0
    fpr = sum(s["fpr"] for s in rated) / n if n else 0.0
    return {"tpr": tpr, "fpr": fpr, "score": tpr - fpr, "categories": n}


def naming_precision(per_cat):
    """(mean naming score over every true positive, the number of them)."""
    total = sum((s["naming"] or 0.0) * s["tp"] for s in per_cat.values())
    count = sum(s["tp"] for s in per_cat.values() if s["naming"] is not None)
    return (total / count if count else None), count


def mount_form_rates(expected, detected):
    """{form: {vulnerable, tp, tpr, safe, fp, fpr}} over the cases whose answer-key
    row names a mount form; empty when the folder wires every case one way."""
    rows = defaultdict(lambda: {"vulnerable": 0, "tp": 0, "safe": 0, "fp": 0})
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
    """Print the rates per mount form, beside the score."""
    print("=" * 78)
    print("MOUNT FORMS (beside the score, never part of it)")
    print("=" * 78)
    print()
    print("How each case is wired into its folder's router. A rate far below the")
    print("others means the tool does not follow that way of wiring.")
    print()
    print("%-34s %5s %5s %7s %5s %5s %7s" % ("Mount form", "Vuln", "TP", "TPR", "Safe", "FP", "FPR"))
    print("-" * 74)
    for form, r in rates.items():
        tpr = "n/a" if r["tpr"] is None else "%.1f%%" % (r["tpr"] * 100)
        fpr = "n/a" if r["fpr"] is None else "%.1f%%" % (r["fpr"] * 100)
        print("%-34s %5d %5d %7s %5d %5d %7s" % (form, r["vulnerable"], r["tp"], tpr, r["safe"], r["fp"], fpr))
    print()


def _pct(x, signed=False):
    """A rate as a percent, or 'n/a' when it is undefined (a one-sided category)."""
    if x is None:
        return "n/a"
    return ("%+.1f%%" if signed else "%.1f%%") % (x * 100)


def print_flat_scoring(per_cat):
    """Print flat aggregate scoring table."""
    print("=" * 78)
    print("FLAT AGGREGATE SCORING")
    print("=" * 78)
    print()
    header = "%-16s %-6s %-5s %-5s %-5s %-5s %7s %7s %7s" % ("Category", "CWE", "TP", "FP", "FN", "TN", "TPR", "FPR", "Score")
    print(header)
    print("-" * 78)
    for cat in sorted(per_cat.keys()):
        s = per_cat[cat]
        print("%-16s %-6d %-5d %-5d %-5d %-5d %7s %7s %7s" % (cat, s["cwe"], s["tp"], s["fp"], s["fn"], s["tn"], _pct(s["tpr"]), _pct(s["fpr"]), _pct(s["score"], signed=True)))
    flat = flat_scores(per_cat)
    print("-" * 78)
    print("%-16s %-6s %-5d %-5d %-5d %-5d %7s %7s %7s" % ("TOTAL", "", flat["tp"], flat["fp"], flat["fn"], flat["tn"], _pct(flat["tpr"]), _pct(flat["fpr"]), _pct(flat["score"], signed=True)))
    print()


def print_category_averaged_scoring(per_cat):
    """Print category-averaged scoring table."""
    print("=" * 78)
    print("CATEGORY-AVERAGED SCORING (macro-averaged)")
    print("=" * 78)
    print()
    print("Each category is weighted equally regardless of test count.")
    print("Each category is scored independently and averaged.")
    print()
    header = "%-16s %-6s %7s %7s %7s" % ("Category", "CWE", "TPR", "FPR", "Score")
    print(header)
    print("-" * 50)
    for cat in sorted(per_cat.keys()):
        s = per_cat[cat]
        print("%-16s %-6d %7s %7s %7s" % (cat, s["cwe"], _pct(s["tpr"]), _pct(s["fpr"]), _pct(s["score"], signed=True)))
    avg = averaged_scores(per_cat)
    excluded = sorted(cat for cat, s in per_cat.items() if s["one_sided"])
    print("-" * 50)
    print("%-16s %-6s %6.1f%% %6.1f%% %+6.1f%%" % ("MACRO AVERAGE", "", avg["tpr"] * 100, avg["fpr"] * 100, avg["score"] * 100))
    if excluded:
        print()
        print("  Left out of the macro average (only one class in the answer key): %s" % ", ".join(excluded))
    print()


def print_naming_precision(per_cat):
    """Print naming precision per category, beside the score."""
    print("=" * 78)
    print("NAMING PRECISION (beside the score, never part of it)")
    print("=" * 78)
    print()
    print("How precisely the detected cases were named: 1.0 when the finding names")
    print("the case's class and no other benchmark class, 1/k when it names k classes.")
    print()
    print("%-16s %-6s %5s %9s" % ("Category", "CWE", "TP", "Precision"))
    print("-" * 40)
    for cat in sorted(per_cat.keys()):
        s = per_cat[cat]
        value = "n/a" if s["naming"] is None else "%.3f" % s["naming"]
        print("%-16s %-6d %5d %9s" % (cat, s["cwe"], s["tp"], value))
    overall, count = naming_precision(per_cat)
    print("-" * 40)
    print("%-16s %-6s %5d %9s" % ("ALL DETECTIONS", "", count, "n/a" if overall is None else "%.3f" % overall))
    print()


def _category_list(value):
    return [c.strip() for c in value.split(",") if c.strip()]


def apply_scope(expected, include, skip):
    """Keep only the categories a tool declares in scope. Returns the scoped
    answer key and the sorted list of categories left out."""
    known = sorted({e["category"] for e in expected.values()})
    unknown = sorted((set(include) | set(skip)) - set(known))
    if unknown:
        print("Error: not a category in this answer key: %s" % ", ".join(unknown), file=sys.stderr)
        print("  Categories here: %s" % ", ".join(known), file=sys.stderr)
        sys.exit(1)
    keep = set(include) if include else set(known)
    keep -= set(skip)
    if not keep:
        print("Error: the declared scope leaves no category to score", file=sys.stderr)
        sys.exit(1)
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
    print("  Total test cases:       %d" % total_tests)
    print("  Vulnerable (ground truth): %d" % total_vuln)
    print("  Safe (ground truth):    %d" % total_safe)
    print("  Vulnerable/safe split:  %d/%d" % (total_vuln * 100 // total_tests, total_safe * 100 // total_tests))
    print("  Tests with findings:    %d" % total_detected)
    if stats is not None:
        print("  SARIF results read:     %d (%d are findings after the no-problem filter)" % (stats["results"], stats["findings"]))
        print("  Findings on a case:     %d  (on no case the key names: %d)" % (stats["on_case"], sum(stats["off_case"].values())))
        if stats.get("misclassed"):
            print("  On a case, other class: %d (named a different benchmark class, not counted as detected)" % stats["misclassed"])
    if out_of_scope:
        print("  Declared out of scope:  %s" % ", ".join(out_of_scope))
        print("  Scope:                  %d categories scored, %d left out by the tool" % (len({e["category"] for e in expected.values()}), len(out_of_scope)))
    print()
    print("  Flat Score:             %+.1f%%" % (flat["score"] * 100))
    print("  Category-Averaged:      %+.1f%% (macro-averaged)" % (avg["score"] * 100))
    if naming_shown:
        overall, count = naming_precision(per_cat)
        print("  Naming precision:       %s over %d detections (beside the score)" % ("n/a" if overall is None else "%.3f" % overall, count))
    print()
    print("  Score interpretation:")
    print("    +100%  Perfect (catches everything, zero false alarms)")
    print("       0%  No measured discrimination (TPR equals FPR; flag-everything")
    print("           and flag-nothing both land here)")
    print("    -100%  Perfectly wrong (flags safe, misses vulnerable)")
    print()


def _sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def sarif_tools(sarif):
    """'name version' of every tool that wrote a run of a SARIF file."""
    out = []
    for run in sarif.get("runs") or []:
        drv = (run.get("tool") or {}).get("driver") or {}
        label = " ".join(str(v) for v in (drv.get("name"), drv.get("semanticVersion") or drv.get("version")) if v)
        if label and label not in out:
            out.append(label)
    return out


def _usage():
    print("Usage: python score_sarif.py <tool_output.sarif> <expectedresults.csv> [options]")
    print()
    print("Arguments:")
    print("  tool_output.sarif      SARIF 2.1.0 file from any SAST tool")
    print("  expectedresults.csv    Ground-truth CSV shipped next to each suite's testcode/")
    print("  --match-mode MODE      cwe (default): a finding must name the test's weakness")
    print("                         filename: any finding on the file counts (no CWE check)")
    print("  --categories A,B       Score only these categories (the tool's declared scope)")
    print("  --skip-categories X,Y  Leave these categories out (declared out of scope)")
    print("  --json                 Print the report as JSON")
    print("  --selftest             Run the built-in checks and exit")
    print()
    print("Examples:")
    print("  python score_sarif.py results.sarif Benchmarks/standalone/java/spring/expectedresults-<version>.csv")
    print("  python score_sarif.py results.sarif Benchmarks/standalone/c/standalone/expectedresults-<version>.csv \\")
    print("      --categories null_deref,use_after_free,buffer_overflow")


def run_selftest():
    """Built-in checks, so a bundle consumer can verify this scorer the way
    `score_apps.py --selftest` verifies the applications scorer. No file I/O."""
    failures = []

    def check(ok, msg):
        if not ok:
            failures.append(msg)

    # The case id is found whether it is the file stem or a per-case directory, with
    # either separator and a route suffix, and is None off any case file.
    for uri, want in [
        ("testcode/benchmark_test_00001.go", "BenchmarkTest00001"),
        ("src/main/java/org/x/BenchmarkTest00042.java", "BenchmarkTest00042"),
        ("app/api/benchmark_test_00007/route.ts", "BenchmarkTest00007"),
        ("src/routes/benchmark_test_00008/+server.ts", "BenchmarkTest00008"),
        ("benchmark_test_00009/Dockerfile", "BenchmarkTest00009"),
        ("app/api/benchmark_test_00010/[id]/route.ts", "BenchmarkTest00010"),
        ("vendor/helpers.ts", None),
    ]:
        got = case_and_folder(uri)[0]
        check(got == want, "case_and_folder(%r) named %r, expected %r" % (uri, got, want))

    expected = {
        "BenchmarkTest00001": {"category": "sqli", "vulnerable": True, "cwe": 89, "mount_form": None},
        "BenchmarkTest00002": {"category": "sqli", "vulnerable": False, "cwe": 89, "mount_form": None},
        "BenchmarkTest00003": {"category": "xss", "vulnerable": True, "cwe": 79, "mount_form": None},
        "BenchmarkTest00004": {"category": "xss", "vulnerable": False, "cwe": 79, "mount_form": None},
    }

    def doc(results, rules=None):
        return {"version": "2.1.0", "runs": [{"tool": {"driver": {"name": "selftest", "rules": rules or []}}, "results": results}]}

    def hit(uri, rule_id):
        return {"ruleId": rule_id, "locations": [{"physicalLocation": {"artifactLocation": {"uri": uri}, "region": {"startLine": 3}}}]}

    # A perfect tool: both vulnerable cases reported on per-case route directories (one
    # folder), silence on the safe cases. Perfect macro score is 1.0.
    detected, naming, folders, stats = read_detections(
        expected,
        doc([hit("app/api/benchmark_test_00001/route.ts", "CWE-89"), hit("app/api/benchmark_test_00003/route.ts", "CWE-79")]),
    )
    check(detected == {"BenchmarkTest00001", "BenchmarkTest00003"}, "perfect tool detected %s" % sorted(detected))
    check(mixed_folders(folders) is None, "two per-case route directories under one folder were refused as a mixed scan")
    check(stats["on_case"] == 2 and stats["findings"] == 2, "accounting miscounted on-case findings: %s" % stats)
    check(abs(averaged_scores(compute_scores(expected, detected, naming))["score"] - 1.0) < 1e-9, "perfect macro score != 1.0")

    # Different runs can reuse a rule id without sharing its CWE metadata.
    sql_run = doc([hit("testcode/BenchmarkTest00001.java", "shared-rule")], [{"id": "shared-rule", "properties": {"cwe": 89}}])["runs"][0]
    xss_run = doc(
        [hit("testcode/BenchmarkTest00003.java", "shared-rule"), hit("testcode/BenchmarkTest00002.java", "shared-rule")],
        [{"id": "shared-rule", "properties": {"cwe": 79}}],
    )["runs"][0]
    for runs in ([sql_run, xss_run], [xss_run, sql_run]):
        found, named, _, accounting = read_detections(expected, {"runs": runs})
        check(found == {"BenchmarkTest00001", "BenchmarkTest00003"}, "reused rule ids credited another run's CWE: %s" % sorted(found))
        check(named == {"BenchmarkTest00001": 1.0, "BenchmarkTest00003": 1.0}, "another run reduced naming precision: %s" % named)
        check(accounting["misclassed"] == 1, "a finding naming the wrong class was credited across runs")
    empty_sql_run = {"tool": sql_run["tool"], "results": []}
    found = read_detections(expected, {"runs": [xss_run, empty_sql_run]})[0]
    check(found == {"BenchmarkTest00003"}, "an empty run changed detections: %s" % sorted(found))

    # A flat BenchmarkTestNNNNN.java case is still matched.
    flat_detected = read_detections(expected, doc([hit("x/testcode/BenchmarkTest00001.java", "CWE-89")]))[0]
    check("BenchmarkTest00001" in flat_detected, "a flat case file was not matched")

    # Naming precision: a finding naming CWE-89 and two other classes scores 1/3.
    naming2 = read_detections(
        expected,
        doc([hit("testcode/benchmark_test_00001.go", "q")], [{"id": "q", "properties": {"tags": ["external/cwe/cwe-089", "external/cwe/cwe-090", "external/cwe/cwe-078"]}}]),
    )[1]
    check(abs(naming2.get("BenchmarkTest00001", 0.0) - 1.0 / 3.0) < 1e-9, "naming precision for a 3-class spray = %s, expected 1/3" % naming2.get("BenchmarkTest00001"))

    # A mis-scan: every finding lands off the key's cases. Visible, not a silent 0.
    mis = read_detections(expected, doc([hit("vendor/lib.go", "CWE-89")]))[3]
    check(mis["findings"] == 1 and mis["on_case"] == 0 and sum(mis["off_case"].values()) == 1, "a mis-scan was not accounted: %s" % mis)

    # A one-sided category is left out of the macro average, not scored 0.
    one_sided = {
        "BenchmarkTest00001": {"category": "sqli", "vulnerable": True, "cwe": 89, "mount_form": None},
        "BenchmarkTest00003": {"category": "xss", "vulnerable": True, "cwe": 79, "mount_form": None},
        "BenchmarkTest00004": {"category": "xss", "vulnerable": False, "cwe": 79, "mount_form": None},
    }
    pc = compute_scores(one_sided, {"BenchmarkTest00001", "BenchmarkTest00003"}, {})
    check(pc["sqli"]["one_sided"] and pc["sqli"]["score"] is None, "an all-vulnerable category was not marked one-sided")
    check(averaged_scores(pc)["categories"] == 1, "the one-sided category was folded into the macro average")

    if failures:
        print("SELFTEST FAILED")
        for f in failures:
            print("  -", f)
        return 1
    print("SELFTEST PASSED")
    return 0


def main():
    args = sys.argv[1:]
    if "--selftest" in args:
        sys.exit(run_selftest())
    positional = []
    match_mode = "cwe"
    include, skip = [], []
    as_json = False

    i = 0
    while i < len(args):
        if args[i] == "--categories" and i + 1 < len(args):
            include.extend(_category_list(args[i + 1]))
            i += 2
        elif args[i] == "--skip-categories" and i + 1 < len(args):
            skip.extend(_category_list(args[i + 1]))
            i += 2
        elif args[i] == "--match-mode" and i + 1 < len(args):
            match_mode = args[i + 1]
            i += 2
        elif args[i] == "--json":
            as_json = True
            i += 1
        elif args[i].startswith("--"):
            print("Error: unknown option %s" % args[i], file=sys.stderr)
            sys.exit(1)
        else:
            positional.append(args[i])
            i += 1

    if match_mode not in ("cwe", "filename"):
        print("Error: --match-mode must be 'cwe' or 'filename'", file=sys.stderr)
        sys.exit(1)

    if len(positional) < 1:
        _usage()
        sys.exit(1)

    sarif_path = positional[0]
    if len(positional) >= 2:
        csv_path = positional[1]
    else:
        print("Error: expected-results CSV path is required, e.g.", file=sys.stderr)
        print("  Benchmarks/standalone/java/spring/expectedresults-<version>.csv", file=sys.stderr)
        sys.exit(1)
    if not os.path.isfile(sarif_path):
        print("Error: SARIF file not found: %s" % sarif_path, file=sys.stderr)
        sys.exit(1)
    if not os.path.isfile(csv_path):
        print("Error: Expected results CSV not found: %s" % csv_path, file=sys.stderr)
        sys.exit(1)

    expected, out_of_scope = apply_scope(load_expected_results(csv_path), include, skip)
    unnamed = sorted(name for name in expected if not _CASE_NAME.match(name))
    if unnamed:
        print("Error: %d cases in this answer key are not named BenchmarkTestNNNNN, so no file can be matched to them: %s" % (len(unnamed), ", ".join(unnamed[:5])), file=sys.stderr)
        sys.exit(1)
    with open(sarif_path, "r", encoding="utf-8") as f:
        sarif = json.load(f)

    detected, naming, folders, stats = read_detections(expected, sarif, match_mode=match_mode)
    problem = mixed_folders(folders)
    if problem:
        print("Error: %s" % problem, file=sys.stderr)
        sys.exit(1)
    if stats["findings"] and stats["on_case"] == 0:
        print("Error: the SARIF has %d finding(s), none on a case this answer key names." % stats["findings"], file=sys.stderr)
        for folder, n in sorted(stats["off_case"].items()):
            print("  %d under %s" % (n, "/".join(folder) or "."), file=sys.stderr)
        print("  Scan the folder that holds this key's testcode/ and score against this key.", file=sys.stderr)
        sys.exit(1)

    per_cat = compute_scores(expected, detected, naming)
    naming_shown = match_mode != "filename"
    inputs = {
        "files": {
            "answer key": {"name": os.path.basename(csv_path), "sha256": _sha256(csv_path)},
            "sarif": {"name": os.path.basename(sarif_path), "sha256": _sha256(sarif_path)},
        },
        "tools": sarif_tools(sarif),
    }

    if as_json:
        overall, count = naming_precision(per_cat)
        report = {
            "scorer": {"name": "score_sarif.py", "version": SCORER_VERSION},
            "inputs": inputs,
            "match_mode": match_mode,
            "out_of_scope": list(out_of_scope),
            "categories": per_cat,
            "category_averaged": averaged_scores(per_cat),
            "flat": flat_scores(per_cat),
            "naming_precision": {"value": overall, "detections": count} if naming_shown else None,
            "mount_forms": mount_form_rates(expected, detected) or None,
            "accounting": stats,
        }
        print(json.dumps(report, indent=2, sort_keys=True))
        return

    print("BenchProctor score_sarif.py %s" % SCORER_VERSION)
    for label, item in inputs["files"].items():
        print("  %s: %s sha256 %s" % (label, item["name"], item["sha256"]))
    print("  tool: %s" % (", ".join(inputs["tools"]) or "not named in the SARIF"))
    print()
    label = "filename-only (CWE ignored)" if match_mode == "filename" else "filename + CWE family"
    print("Mode: %s matching" % label)
    print()
    print_category_averaged_scoring(per_cat)
    print_flat_scoring(per_cat)
    if naming_shown:
        print_naming_precision(per_cat)
    rates = mount_form_rates(expected, detected)
    if rates:
        print_mount_forms(rates)
    print_summary(expected, detected, per_cat, out_of_scope, naming_shown, stats)


if __name__ == "__main__":
    main()

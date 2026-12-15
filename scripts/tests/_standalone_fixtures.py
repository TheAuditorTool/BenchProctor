"""Synthetic standalone answer keys, findings and shared-sink traces."""

from __future__ import annotations

import contextlib
import json

import score_standalone as s

KEY = """# test name,category,real vulnerability,CWE,mount form
# example-suite v0
# 4 test cases, dataset 0
BenchmarkTest00001,sqli,true,89,fixed
BenchmarkTest00002,sqli,false,89,fixed
BenchmarkTest00003,xss,true,79,fixed
BenchmarkTest00004,xss,false,79,fixed
"""


def hit(uri, rule_id="CWE-89", line=3, **more):
    """One SARIF result on ``uri``."""
    return dict({"ruleId": rule_id, "locations": [{"physicalLocation": {"artifactLocation": {"uri": uri}, "region": {"startLine": line}}}]}, **more)


def sarif(results, rules=None, **run):
    """A SARIF 2.1.0 document of one run, read the way the scorer reads a file."""
    run = dict({"tool": {"driver": {"name": "probe", "version": "1.2.3", "rules": rules or []}}, "results": results}, **run)
    return s.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [run]})).mutable_copy()


def detect(results, rules=None, key=KEY, mode="cwe", document=None):
    expected = s.expected_from_text(key)
    detected, naming, folders, stats = s.read_detections(expected, document or sarif(results, rules), match_mode=mode)
    return expected, detected, naming, folders, stats


def macro(results, rules=None, key=KEY, mode="cwe"):
    expected, detected, naming, _folders, _stats = detect(results, rules, key, mode)
    return s.averaged_scores(s.compute_scores(expected, detected, naming))["score"]


@contextlib.contextmanager
def refused_with(test, code):
    with test.assertRaises(s.Refused) as error:
        yield
    test.assertEqual(error.exception.code, code, str(error.exception))


def refusal(test, call, *args):
    """The text of the refusal ``call(*args)`` must raise."""
    with test.assertRaises(s.Refused) as raised:
        call(*args)
    return str(raised.exception)


def place(uri, line=3):
    """One SARIF location."""
    return {"physicalLocation": {"artifactLocation": {"uri": uri}, "region": {"startLine": line}}}


def shared_sink(flows=(), related=(), rule_id="CWE-89", uri="testcode/app_runtime.py"):
    """A finding whose own location is in a file no case owns: ``flows`` are its code
    flows, each the (uri, line) of its steps, and ``related`` its related locations."""
    finding = hit(uri, rule_id, line=303)
    if flows:
        finding["codeFlows"] = [{"threadFlows": [{"locations": [{"location": place(*step)} for step in flow]}]} for flow in flows]
    if related:
        finding["relatedLocations"] = [place(*step) for step in related]
    return finding


def from_case(number, sink="testcode/app_runtime.py"):
    """A code flow from a case file into a shared helper."""
    case = "testcode/benchmark_test_%05d.py" % number
    return [(case, 22), (case, 24), (sink, 302), (sink, 303)]

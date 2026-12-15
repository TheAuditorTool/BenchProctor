"""Synthetic application graphs, paired answer keys and SARIF evidence.

A shop gateway calls its ledger service. The vault twin has a control on the path."""

from __future__ import annotations

import contextlib
import io
import json

import score_apps as a

SHOP, VAULT, MART = "applications/shop_0001", "applications/vault_0002", "applications/mart_0003"
S, V, M = SHOP + "/services/", VAULT + "/services/", MART + "/services/"
TWO_SERVICES = (("gateway", "services/gateway/app.py"), ("ledger", "services/ledger/app.py"))


def app(app_id, flows, door=(306, True), completes=True, edges=((0, 1),), services=TWO_SERVICES, archetype="shop"):
    """One application for ``graph``. A flow is (key, class, cwe, kind, truth, service,
    file under the application's folder, first line[, last line]); ``door`` is the
    front door's (CWE, whether the weakness is real), or None for no front door."""
    return {"id": app_id, "flows": list(flows), "door": door, "completes": completes, "edges": edges, "services": services, "archetype": archetype}


def graph(*apps):
    """(flows key, chains key) of some applications, as the two CSV files of a graph hold them."""
    flow_rows = []
    chain_rows: list[tuple] = []
    for ap in apps:
        root = ap["id"] + "/"
        files = [root + path for _name, path in ap["services"]]
        entry_service, entry_file = (ap["services"][0][0], files[0]) if files else ("", "")
        planted = set()
        for key, category, cwe, kind, truth, service, path, line, *last in ap["flows"]:
            vulnerable = truth != a.SANITIZED_EFFECTIVE
            planted |= {cwe} if vulnerable else set()
            flow_rows.append((key, category, str(vulnerable).lower(), cwe, kind, truth, ap["id"], ap["archetype"], service, root + path, line, last[0] if last else line))
        door_cwe, door_real = ap["door"] or ("", False)
        if ap["door"]:
            truth = "ENTRY_WEAKNESS" if door_real else "ENTRY_CONTROLLED"
            flow_rows.append((ap["id"] + ":entry", "entry_weakness", str(door_real).lower(), door_cwe, "entry", truth, ap["id"], ap["archetype"], entry_service, entry_file, 1, 1))
        impact = next((flow[2] for flow in ap["flows"] if flow[3] == "primary"), "")
        about = (entry_service, entry_file, door_cwe, str(door_real).lower(), impact, str(ap["completes"]).lower(), ";".join(str(c) for c in sorted(planted)))
        for number, (src, dst) in enumerate(ap["edges"]):
            chain_rows.append((ap["id"], ap["archetype"], number, src, ap["services"][src][0], files[src], dst, ap["services"][dst][0], files[dst], "http") + about)
        if not ap["edges"]:
            chain_rows.append((ap["id"], ap["archetype"]) + ("",) * 8 + about)
    comments = ["# " + ",".join(a.FLOWS_CSV_COLUMNS), "# example-graph v0", "# %d test cases, dataset 0" % len(flow_rows), "# language=python framework=example shape=application"]
    flows_key = "\n".join(comments + [",".join(str(cell) for cell in row) for row in flow_rows]) + "\n"
    chains_key = "\n".join(["# " + ",".join(a.CHAINS_CSV_COLUMNS)] + [",".join(str(cell) for cell in row) for row in chain_rows]) + "\n"
    return flows_key, chains_key


def shop(app_id=SHOP, prefix="Shop0001", extra=(), **changes):
    """A two-service application with a primary flow in its ledger, a planted
    weakness beside it, a benign module in its gateway and an open front door."""
    flows = [
        (prefix, "sqli", 89, "primary", a.UNSANITIZED, "ledger", "services/ledger/app.py", 9),
        (prefix + "_p00", "cmdi", 78, "planted", a.UNSANITIZED, "ledger", "services/ledger/export.py", 3),
        (prefix + "_b00", "xss", 79, "benign", a.SANITIZED_EFFECTIVE, "gateway", "services/gateway/report.py", 2),
    ]
    return app(app_id, flows + list(extra), **changes)


def vault():
    """The twin with a control on the path: its chain is blocked, its front door is
    controlled, and its one flow is safe."""
    flows = [("Vault0002", "sqli", 89, "primary", a.SANITIZED_EFFECTIVE, "ledger", "services/ledger/app.py", 4)]
    return app(VAULT, flows, door=(306, False), completes=False, archetype="vault")


def corpus(*apps):
    with contextlib.redirect_stderr(io.StringIO()):
        return a.public_corpus_from_text(*graph(*apps))


def at(path, line=None):
    physical = {"artifactLocation": {"uri": path}}
    if line:
        physical["region"] = {"startLine": line}
    return {"physicalLocation": physical}


def result(path, line=None, cwe=None, rule=None, flows=(), **more):
    """One SARIF result. ``flows`` are its code flows, each the (path, line) of its steps."""
    out = dict({"ruleId": rule or ("CWE-%d" % cwe if cwe else "unnamed-check"), "locations": [at(path, line)]}, **more)
    if flows:
        out["codeFlows"] = [{"threadFlows": [{"locations": [{"location": at(step_path, step_line)} for step_path, step_line in flow]}]} for flow in flows]
    return out


def read(results, rules=None, **run):
    """A SARIF 2.1.0 document of one run, read the way the scorer reads a file."""
    run = dict({"tool": {"driver": {"name": "probe", "rules": rules or []}}, "results": list(results)}, **run)
    return a.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [run]})).mutable_copy()


def score(key, results, rules=None):
    return a.score(key, a.tool_findings_from_sarif(read(results, rules)))


def naming(*cwes):
    """A rule ``r`` that names these CWEs."""
    return [{"id": "r", "properties": {"cwe": ["CWE-%d" % cwe for cwe in cwes]}}]


def refusal(test, call, *args):
    """The text of the refusal ``call(*args)`` must raise."""
    with test.assertRaises(a.Refused) as raised, contextlib.redirect_stderr(io.StringIO()):
        call(*args)
    return str(raised.exception)


@contextlib.contextmanager
def refuses(test, code):
    with test.assertRaises(a.Refused) as raised:
        yield
    test.assertEqual(raised.exception.code, code, str(raised.exception))


THREAD = [(S + "gateway/app.py", 4), (S + "ledger/app.py", 9)]
TRACED = result(S + "ledger/app.py", 9, 89, flows=[THREAD])
PLANTED = result(S + "ledger/export.py", 3, 78)
DOOR = result(S + "gateway/app.py", 4, 306)
PERFECT = [TRACED, PLANTED, DOOR]

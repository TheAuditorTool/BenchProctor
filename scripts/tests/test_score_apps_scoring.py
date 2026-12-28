#!/usr/bin/env python3
"""Application flow judgments, CWE identification, chain recovery and reports."""

from __future__ import annotations

import contextlib
import io
import json
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

with patch.object(sys, "path", [str(Path(__file__).resolve().parent), *sys.path]):
    from _scorer_paths import SCRIPTS

    sys.path.insert(0, str(SCRIPTS))
    import score_apps as a
    from shared import cwe as taxonomy, reporting
    from _apps_fixtures import DOOR, M, MART, PERFECT, PLANTED, S, SHOP, THREAD, TRACED, TWO_SERVICES, V, VAULT, app, at, corpus, graph, naming, read, result, score, shop, vault


class TheTriple(unittest.TestCase):
    """(J1, A2, S3): flow judgment, CWE identification, chain reconstruction."""

    def setUp(self):
        self.key = corpus(shop(), vault())

    def test_a_tool_right_about_everything_scores_one_on_each(self):
        rep = score(self.key, PERFECT)
        self.assertEqual(rep["triple"], [1.0, 1.0, 1.0])
        self.assertEqual((rep["layer1"]["tp"], rep["layer1"]["fp"], rep["layer1"]["tn"], rep["layer1"]["fn"]), (2, 0, 2, 0))
        self.assertEqual((rep["layer2"]["naming_precision"], rep["layer2"]["named"]), (1.0, 2))
        l3 = rep["layer3"]
        self.assertEqual((l3["apps_completed"], l3["apps_scored"], l3["blocked_chain_true_negatives"]), (1, 1, 1))
        self.assertEqual((l3["cwe_recall"], l3["entry_weakness_hits"], l3["entry_controlled_silent"]), (1.0, 1, 1))
        self.assertEqual((l3["chain_precision"], l3["chain_j"], l3["front_door_j"]), (1.0, 1.0, 1.0))
        self.assertEqual((rep["layer1"]["unclaimed"], rep["layer1"]["duplicates"]), ({}, 0))

    def test_a_tool_that_reports_nothing_has_nothing_to_name_and_recovers_nothing(self):
        rep = score(self.key, [])
        self.assertEqual(rep["triple"], [0.0, None, 0.0])
        self.assertEqual(rep["layer1"]["fn"], 2)
        l3 = rep["layer3"]
        self.assertEqual((l3["cwe_recall"], l3["cwe_recall_apps"]), (0.0, 1), "recall is 0 over the key's applications, not n/a")
        self.assertEqual((l3["chain_j"], l3["front_door_j"]), (0.0, 0.0), "claiming nothing is no discrimination")
        self.assertEqual((l3["chain_precision"], l3["completed_chain_missed"]), (None, 1))

    def test_firing_on_safe_flows_costs_layer_one(self):
        noisy = PERFECT + [result(S + "gateway/report.py", 2, 79), result(V + "ledger/app.py", 4, 89)]
        rep = score(self.key, noisy)
        self.assertEqual((rep["layer1"]["fp"], rep["triple"][0]), (2, 0.0))
        self.assertEqual(rep["layer3"]["blocked_chain_false_positives"], 0, "a finding without a thread flow claims no chain")

    def test_youdens_j_stays_defined_for_an_application_whose_flows_are_all_vulnerable(self):
        self.assertEqual(a.LayerOneResult(tp=3).youden_j, 1.0)
        self.assertEqual(a.LayerOneResult(fn=3).youden_j, -1.0)
        self.assertAlmostEqual(a.LayerOneResult(tp=3, fn=1, tn=2, fp=2).youden_j, 0.75 + 0.5 - 1.0)
        self.assertIsNone(a.LayerOneResult(tp=3).specificity, "a rate with nothing to divide by is n/a, not 0")


class LayerOne(unittest.TestCase):
    """A finding judges the declared flow whose sink statement holds its line, on the flow's file."""

    def setUp(self):
        self.key = corpus(shop(), vault())

    def test_a_second_finding_on_a_flow_is_a_duplicate_and_one_on_no_flow_is_unclaimed(self):
        more = PERFECT + [
            result(S + "ledger/app.py", 9, 89),
            result(S + "ledger/app.py", 10, 89),
            result(S + "gateway/report.py", 30, 79),
            result(S + "ledger/handlers.py", 5, 89),
            result(SHOP + "/docker-compose.yml", 3, 798),
            result("vendor/lib.py", 3, 89),
        ]
        rep = score(self.key, more)
        self.assertEqual(rep["triple"], [1.0, 1.0, 1.0], "neither is a judgment on a declared flow, so neither is charged")
        self.assertEqual(rep["layer1"]["duplicates"], 1)
        self.assertEqual(rep["layer1"]["unclaimed"], {
            "a benign module, away from its declared line": 1,
            "a vulnerable flow's file, away from its line": 1,
            "dependency, lock and container files": 1,
            "other source in an application": 1,
            "outside every application": 1,
        })

    def test_paths_are_compared_by_whole_segments_whatever_the_separator_or_scheme(self):
        spelled = [result("C:\\scan\\applications\\shop_0001\\services\\ledger\\app.py", 9, 89), result("file:///scan/applications/shop_0001/services/ledger/export.py", 3, 78)]
        self.assertEqual(score(self.key, spelled)["layer1"]["tp"], 2)

    def test_a_path_two_applications_share_names_neither(self):
        for short in ("app.py", "ledger/app.py", "services/ledger/app.py"):
            rep = score(self.key, [result(short, 9, 89), result(short, 4, 89)])
            self.assertEqual((rep["layer1"]["tp"], rep["layer1"]["fp"]), (0, 0), short)
        self.assertEqual(score(self.key, [result("shop_0001/services/ledger/app.py", 9, 89)])["layer1"]["tp"], 1)

    def test_a_finding_without_a_line_judges_no_flow(self):
        self.assertEqual(score(self.key, [result(S + "ledger/app.py", None, 89)])["layer1"]["tp"], 0)

    def test_every_location_of_a_result_is_read(self):
        both = result(S + "ledger/app.py", 9, 89)
        both["locations"].append(at(S + "gateway/report.py", 2))
        rep = score(self.key, [both])
        self.assertEqual((rep["layer1"]["tp"], rep["layer1"]["fp"]), (1, 1))

    def test_an_artifact_named_by_its_index_is_resolved(self):
        results = [{"ruleId": "CWE-89", "locations": [{"physicalLocation": {"artifactLocation": {"index": 0}, "region": {"startLine": 9}}}]},
                   {"ruleId": "CWE-78", "locations": [{"physicalLocation": {"artifactLocation": {"index": 1}, "region": {"startLine": 3}}}]}]
        document = read(results, artifacts=[{"location": {"uri": S + "ledger/app.py"}}, {"location": {"uri": S + "ledger/export.py"}}])
        self.assertEqual(a.score(self.key, a.tool_findings_from_sarif(document))["layer1"]["tp"], 2)

    def test_a_result_that_is_not_a_finding_judges_nothing(self):
        for marks, counted in (
            ({"kind": "pass"}, False),
            ({"kind": "notApplicable"}, False),
            ({"kind": "informational"}, False),
            ({"suppressions": [{"kind": "inSource"}]}, False),
            ({"suppressions": [{"kind": "external", "status": "accepted"}]}, False),
            ({"baselineState": "absent"}, False),
            ({"kind": "fail"}, True),
            ({"kind": "review"}, True),
            ({"suppressions": [{"kind": "inSource", "status": "rejected"}]}, True),
            ({"suppressions": [{"kind": "inSource", "status": "underReview"}]}, True),
            ({"baselineState": "new"}, True),
        ):
            findings = a.tool_findings_from_sarif(read([dict(TRACED, **marks), dict(PLANTED, **marks)]))
            self.assertEqual(len(findings), 2 if counted else 0, marks)

    def test_the_statement_that_starts_nearer_is_judged_whatever_the_keys_row_order(self):
        around = ("Shop0001_b01", "sqli", 89, "benign", a.SANITIZED_EFFECTIVE, "ledger", "services/ledger/app.py", 8, 10)
        first = shop()
        first["flows"].insert(0, around)
        for label, application in (("first", first), ("last", shop(extra=[around]))):
            warnings = io.StringIO()
            with contextlib.redirect_stderr(warnings):
                key = a.public_corpus_from_text(*graph(application, vault()))
            self.assertIn("touch in", warnings.getvalue(), "two statements sharing a line are reported when the key loads")
            l1 = score(key, [result(S + "ledger/app.py", 9, 89), PLANTED])["layer1"]
            self.assertEqual((l1["tp"], l1["fp"], l1["fn"]), (2, 0, 0), "with the wider benign statement listed " + label)

    def test_a_sink_statement_that_opens_a_block_spans_it(self):
        spanning = shop()
        spanning["flows"][0] = spanning["flows"][0] + (11,)
        key = corpus(spanning, vault())
        for line, tp in ((9, 2), (11, 2), (8, 1), (12, 1)):
            self.assertEqual(score(key, [result(S + "ledger/app.py", line, 89), PLANTED])["layer1"]["tp"], tp, line)

    def test_broken_sanitizer_recall_is_its_own_number(self):
        broken = ("Shop0001_p01", "pathtraver", 22, "planted", a.SANITIZED_BROKEN, "ledger", "services/ledger/files.py", 6)
        key = corpus(shop(extra=[broken]), vault())
        self.assertEqual(score(key, PERFECT + [result(S + "ledger/files.py", 6, 22)])["layer1"]["broken_sanitizer_recall"], 1.0)
        self.assertEqual(score(key, PERFECT)["layer1"]["broken_sanitizer_recall"], 0.0)
        self.assertIsNone(score(self.key, PERFECT)["layer1"]["broken_sanitizer_recall"], "n/a when no flow has a bypassable sanitizer")
        self.assertNotIn("broken-sanitizer", a.render(score(self.key, PERFECT)))
        self.assertIn("broken-sanitizer recall 0.0000", a.render(score(key, PERFECT)))

    def test_broken_sanitizer_recall_is_a_share(self):
        broken = [("Shop0001_p%02d" % n, "pathtraver", 22 + n, "planted", a.SANITIZED_BROKEN, "ledger", "services/ledger/files%d.py" % n, 6) for n in (1, 2, 3)]
        key = corpus(shop(extra=broken), vault())
        rep = score(key, PERFECT + [result(S + "ledger/files1.py", 6, 23)])
        self.assertEqual((rep["layer1"]["broken_sanitizer_flows"], rep["layer1"]["broken_sanitizer_recall"]), (3, round(1 / 3, 4)))


class SinksInSharedCode(unittest.TestCase):
    """A finding in a file that holds no declared sink statement (a helper several modules
    share) judges the flows whose sink statement its own code flows pass through."""

    HELPER = S + "ledger/db.py"

    def setUp(self):
        self.key = corpus(shop(), vault())

    def through(self, *steps, helper=None, cwe=89):
        helper = helper or self.HELPER
        return result(helper, 30, cwe, flows=[list(steps) + [(helper, 29), (helper, 30)]])

    def test_a_path_through_a_sink_statement_judges_its_flow(self):
        traced = self.through((S + "gateway/app.py", 4), (S + "ledger/app.py", 7), (S + "ledger/app.py", 9))
        rep = score(self.key, [traced, PLANTED, DOOR])
        self.assertEqual(rep["triple"], [1.0, 1.0, 1.0], "the flow is found, named and its edge followed, all by the finding in the helper")
        self.assertEqual((rep["layer1"]["through_code_flows"], rep["layer1"]["unclaimed"], rep["layer1"]["duplicates"]), (1, {}, 0))
        row = next(row for row in rep["flows"] if row["key"] == "Shop0001")
        self.assertEqual((row["outcome"], row["rules"], row["naming"]), ("TP", ["CWE-89"], "exact"))
        self.assertEqual(rep["layer3"]["cwe_recall"], 1.0, "a planted weakness found through the helper is found")
        self.assertIn("1 findings in a file that holds no declared sink judged a flow through their code flows", a.render(rep))

    def test_a_path_through_a_benign_sink_statement_is_a_false_positive(self):
        rep = score(self.key, [self.through((S + "gateway/report.py", 2), cwe=79)])
        self.assertEqual((rep["layer1"]["fp"], rep["layer1"]["tp"]), (1, 0))

    def test_a_path_that_misses_the_statement_judges_nothing(self):
        beside = self.through((S + "ledger/app.py", 30), (S + "ledger/handlers.py", 9))
        rep = score(self.key, [beside, result(self.HELPER, 30, 89)])
        self.assertEqual((rep["layer1"]["tp"], rep["layer1"]["through_code_flows"]), (0, 0))
        self.assertEqual(rep["layer1"]["unclaimed"], {"other source in an application": 2})

    def test_a_finding_in_a_file_that_holds_a_sink_is_judged_by_its_own_line_alone(self):
        elsewhere = result(S + "ledger/app.py", 40, 78, flows=[[(S + "ledger/export.py", 3), (S + "ledger/app.py", 40)]])
        rep = score(self.key, [elsewhere])
        self.assertEqual(rep["layer1"]["tp"], 0, "its own file holds a sink statement, so its path through another flow's statement judges nothing")
        self.assertEqual(rep["layer1"]["unclaimed"], {"a vulnerable flow's file, away from its line": 1})

    def test_several_copies_of_one_shared_finding_judge_the_flow_once(self):
        steps = [(S + "ledger/app.py", 9)]
        rep = score(self.key, [self.through(*steps), self.through(*steps, helper=S + "gateway/db.py"), self.through(*steps, helper=V + "ledger/db.py")])
        self.assertEqual((rep["layer1"]["tp"], rep["layer1"]["duplicates"], rep["layer1"]["through_code_flows"]), (1, 2, 3))

    def test_a_result_with_a_location_on_a_sink_file_is_judged_there_alone(self):
        """Its location in the helper does not also judge through the result's code flows,
        as score_standalone.py reads a result with a location on a case file."""
        thread = [(self.HELPER, 30), (S + "ledger/app.py", 9)]
        for line, tp in ((9, 1), (40, 0)):
            both = result(S + "ledger/app.py", line, 89, flows=[thread])
            both["locations"].insert(0, at(self.HELPER, 30))
            with self.subTest(line=line):
                l1 = score(self.key, [both])["layer1"]
                self.assertEqual((l1["tp"], l1["duplicates"], l1["through_code_flows"]), (tp, 0, 0))

    def test_a_helper_in_another_application_still_counts_for_the_application_the_path_runs_through(self):
        traced = self.through((S + "gateway/app.py", 4), (S + "ledger/app.py", 9), helper=V + "ledger/db.py")
        rep = score(self.key, [traced, PLANTED, DOOR])
        self.assertEqual(rep["triple"], [1.0, 1.0, 1.0])
        shop_row = rep["applications"][0]
        self.assertEqual((shop_row["layer1_j"], shop_row["below_floor"], shop_row["planted_cwes_found"]), (1.0, False, 2))


class LayerTwo(unittest.TestCase):
    """Over the flows judged correctly: 1.0 for the flow's CWE family, 0.5 for a parent, 0 otherwise."""

    def setUp(self):
        self.key = corpus(shop(), vault())

    def accuracy(self, *cwes):
        return score(self.key, [result(S + "ledger/app.py", 9, rule="r"), PLANTED], naming(*cwes))["layer2"]["accuracy"]

    def test_exact_parent_and_wrong(self):
        self.assertEqual(self.accuracy(564), 1.0, "a narrower form of the flow's CWE is exact")
        self.assertEqual(self.accuracy(89, 943), 1.0)
        self.assertEqual(self.accuracy(943), 0.75, "the parent alone is half, over two flows")
        self.assertEqual(self.accuracy(79), 0.5, "another class in the graph is wrong")
        self.assertEqual(self.accuracy(74), 0.5, "a grandparent is not a parent")

    def test_only_this_graphs_families_and_direct_parents_judge_a_flow(self):
        for diagnostic in (None, 90, 401, 772, 116, 476, 306):
            with self.subTest(diagnostic=diagnostic):
                report = score(self.key, [result(S + "ledger/app.py", 9, diagnostic), PLANTED,
                                          result(S + "gateway/report.py", 2, diagnostic)])
                l1 = report["layer1"]
                self.assertEqual((l1["tp"], l1["fp"], l1["tn"], l1["fn"]), (1, 0, 2, 1))
                self.assertEqual(l1["location_only"], {"tp": 2, "fp": 1, "tn": 1, "fn": 0, "youden_j": 0.5})
                self.assertEqual(l1["unclaimed"], {"names only CWEs outside this graph's classes" if diagnostic else "names no CWE": 2})
                self.assertNotIn("unnamed", report["layer2"])
                self.assertIn("Location only (outside the triple): TP 2  FP 1  TN 1  FN 0  J 0.5000", a.render(report))
        for diagnostic, tier in ((564, "exact"), (943, "parent"), (79, "wrong"), (83, "wrong"), (74, "wrong")):
            report = score(self.key, [result(S + "ledger/app.py", 9, diagnostic), result(S + "gateway/report.py", 2, diagnostic)])
            self.assertEqual((report["layer1"]["tp"], report["layer1"]["fp"], report["layer2"][tier]), (1, 1, 1))

    def test_scope_uses_the_whole_graph_and_includes_benign_only_classes(self):
        extra = ("Elsewhere", "pathtraver", 22, "benign", a.SANITIZED_EFFECTIVE, "ledger", "services/ledger/files.py", 1)
        key = corpus(shop(), shop(MART, "Mart0003", extra=[extra]))
        for cwe in (22, 23, 706):
            wrong = [result(S + "ledger/app.py", 9, cwe), result(S + "gateway/report.py", 2, cwe)]
            report = score(key, wrong)
            self.assertEqual((report["layer1"]["tp"], report["layer1"]["fp"], report["layer2"]["wrong"]), (1, 1, 1))
            self.assertEqual(score(self.key, wrong)["layer1"]["tp"], 0)

    def test_shared_matches_and_the_application_floor_use_the_same_filter(self):
        shared = result("helper.py", 1, 476, flows=[THREAD])
        rep = score(self.key, [shared, DOOR])
        self.assertEqual(rep["triple"], [0, None, 0])
        self.assertEqual(rep["layer1"]["location_only"]["tp"], 1)
        self.assertEqual(rep["layer1"]["through_code_flows"], 0)
        self.assertEqual(rep["layer1"]["unclaimed"], {"names only CWEs outside this graph's classes": 1})
        app_row = rep["applications"][0]
        self.assertTrue(app_row["below_floor"])
        self.assertTrue(app_row["front_door_claimed"])
        self.assertEqual(app_row["edges_followed"], 1)
        rep = score(self.key, [dict(shared, ruleId="CWE-943"), DOOR])
        self.assertEqual(rep["triple"], [0.5, 0.5, 1])
        self.assertEqual(rep["layer1"]["through_code_flows"], 1)
        self.assertFalse(rep["applications"][0]["below_floor"])

    def test_lint_cannot_dilute_an_eligible_hit_or_charge_a_benign_flow(self):
        rep = score(self.key, PERFECT + [result(S + "ledger/app.py", 9, 476), result(S + "gateway/report.py", 2)])
        self.assertEqual(rep["triple"], [1, 1, 1])
        self.assertEqual(rep["layer1"]["duplicates"], 0)
        self.assertEqual(rep["layer1"]["location_only"]["youden_j"], 0.5)
        self.assertEqual(rep["layer1"]["unclaimed"], {"names no CWE": 1, "names only CWEs outside this graph's classes": 1})
        self.assertEqual(rep["flows"][0]["cwes"], [89])
        self.assertEqual(rep["layer2"]["naming_precision"], 1)

    def test_every_class_has_its_parents_and_each_parent_row_heads_a_class(self):
        self.assertEqual(set(a.CWE_PARENTS), set(a.CWE_FAMILIES))

    def test_several_findings_on_one_flow_name_the_union_whatever_their_order(self):
        generic, exact = result(S + "ledger/app.py", 9, 79), result(S + "ledger/app.py", 9, 89)
        one, other = score(self.key, [generic, exact, PLANTED]), score(self.key, [exact, generic, PLANTED])
        self.assertEqual(one["layer2"], other["layer2"])
        self.assertEqual((one["layer2"]["accuracy"], one["layer2"]["naming_precision"], one["layer1"]["duplicates"]), (1.0, 0.75, 1))

    def test_naming_every_class_keeps_a2_and_shows_in_naming_precision(self):
        everything = naming(*(sorted(a.CWE_FAMILIES) + sorted(taxonomy.ENTRY_FAMILIES)))
        rep = score(self.key, [result(S + "ledger/app.py", 9, rule="r", flows=[THREAD]), result(S + "ledger/export.py", 3, rule="r")], everything)
        self.assertEqual((rep["layer2"]["accuracy"], rep["layer2"]["naming_precision"]), (1.0, round(1 / len(a.CWE_FAMILIES), 4)))
        self.assertEqual((rep["layer3"]["entry_weakness_hits"], rep["triple"][2]), (0, 0.5), "a CWE tagged onto a sink finding earns no entry bit")
        self.assertEqual((rep["layer3"]["front_door_j"], rep["layer3"]["chain_j"]), (0.0, 1.0))

    def test_a_rule_named_by_its_position_lends_its_cwe(self):
        results = [dict(result(S + "ledger/app.py", 9), rule={"index": 0}), dict(result(S + "ledger/export.py", 3), rule={"index": 1})]
        for res in results:
            del res["ruleId"]
        self.assertEqual(score(self.key, results, [{"id": "CWE-89"}, {"id": "CWE-78"}])["layer2"]["accuracy"], 1.0)

    def test_a_cwe_is_read_wherever_tools_put_it(self):
        want = score(self.key, PERFECT)["triple"]
        tags = [{"id": "check-%d" % cwe, "properties": {"tags": ["security", "external/cwe/cwe-%03d" % cwe]}} for cwe in (89, 78, 306)]
        guid = "00000000-0000-0000-0000-%012d"
        taxa = [{"id": "check-%d" % cwe, "relationships": [{"target": {"guid": guid % cwe, "toolComponent": {"name": "CWE"}}, "kinds": ["superset"]}]} for cwe in (89, 78, 306)]
        taxonomy = [{"name": "CWE", "taxa": [{"id": str(cwe), "guid": guid % cwe, "name": "Weakness"} for cwe in (89, 78, 306)]}]
        renamed = [dict(res, ruleId="check-" + res["ruleId"][4:]) for res in PERFECT]
        self.assertEqual(a.score(self.key, a.tool_findings_from_sarif(read(renamed, tags)))["triple"], want)
        self.assertEqual(a.score(self.key, a.tool_findings_from_sarif(read(renamed, taxa, taxonomies=taxonomy)))["triple"], want)
        other = json.loads(json.dumps(taxa).replace('"CWE"', '"CAPEC"'))
        capec = a.tool_findings_from_sarif(read(renamed, other, taxonomies=[dict(taxonomy[0], name="CAPEC")]))
        self.assertTrue(all(not finding.cwes for finding in capec), "another taxonomy's numbers are not CWEs")

    def test_a_rules_own_number_is_not_a_cwe(self):
        rep = score(self.key, [TRACED, PLANTED, result(S + "gateway/app.py", 4, rule="G306")])
        self.assertEqual((rep["layer3"]["entry_weakness_hits"], rep["layer1"]["fp"]), (0, 0))

    def test_a_rule_another_run_declares_lends_nothing(self):
        def run(results, cwe):
            return {"tool": {"driver": {"name": "t", "rules": [{"id": "shared", "properties": {"tags": ["external/cwe/cwe-%03d" % cwe]}}]}}, "results": results}

        sql, xss = run([result(S + "ledger/app.py", 9, rule="shared")], 89), run([result(S + "gateway/report.py", 2, rule="shared")], 79)
        for runs in ([sql, xss], [xss, sql]):
            findings = a.tool_findings_from_sarif(a.sarif_from_text(json.dumps({"version": "2.1.0", "runs": runs})))
            self.assertEqual({f.path: f.cwes for f in findings}, {S + "ledger/app.py": frozenset({89}), S + "gateway/report.py": frozenset({79})})
        misnamed = run([result(S + "ledger/app.py", 9, rule="shared")], 79)
        alone = a.score(self.key, a.tool_findings_from_sarif(a.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [misnamed]}))))
        lent = a.score(self.key, a.tool_findings_from_sarif(a.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [misnamed, run([], 89)]}))))
        self.assertEqual((lent["layer2"], lent["layer3"]), (alone["layer2"], alone["layer3"]), "a run with no results moved a layer")
        door = run([result(V + "gateway/app.py", 1, rule="shared")], 79)
        claimed = a.score(self.key, a.tool_findings_from_sarif(a.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [door, run([], 306)]}))))
        self.assertEqual(claimed["layer3"]["entry_false_claims"], 0, "another run's rule made a front-door claim")

    def test_identification_recall_puts_the_tool_that_names_more_flows_first(self):
        extra = [("Shop0001_p01", "pathtraver", 22, "planted", a.UNSANITIZED, "ledger", "services/ledger/files.py", 6),
                 ("Shop0001_p02", "ssrf", 918, "planted", a.UNSANITIZED, "ledger", "services/ledger/fetch.py", 7)]
        key = corpus(shop(extra=extra), vault())
        few = [result(S + "ledger/app.py", 9, 89)]
        many = few + [PLANTED, result(S + "ledger/files.py", 6, 22), result(S + "ledger/fetch.py", 7, 89)]
        one, three = score(key, few)["layer2"], score(key, many)["layer2"]
        self.assertEqual((one["accuracy"], three["accuracy"]), (1.0, 0.75), "A2 averages over what each tool found")
        self.assertEqual((one["identification_recall"], three["identification_recall"]), (0.25, 0.75))
        self.assertEqual((one["exact"], three["exact"], one["vulnerable_flows"], three["vulnerable_flows"]), (1, 3, 4, 4))
        silent = score(key, [])["layer2"]
        self.assertEqual((silent["accuracy"], silent["identification_recall"]), (None, 0.0))
        safe = score(corpus(vault()), [])["layer2"]
        self.assertEqual((safe["identification_recall"], safe["vulnerable_flows"]), (None, 0))

    def test_a_parent_or_another_class_earns_no_identification_recall(self):
        for cwe in (943, 79):
            layer = score(self.key, [result(S + "ledger/app.py", 9, cwe), PLANTED])["layer2"]
            self.assertEqual((layer["identification_recall"], layer["vulnerable_flows"]), (0.5, 2), cwe)

    def test_naming_precision_leaves_out_the_flows_named_wrongly(self):
        rules = [{"id": "wide", "properties": {"cwe": ["CWE-89", "CWE-90"]}}]
        rep = score(self.key, [result(S + "ledger/app.py", 9, rule="wide"), result(S + "ledger/export.py", 3, 79)], rules)
        self.assertEqual((rep["layer2"]["exact"], rep["layer2"]["wrong"], rep["layer2"]["accuracy"]), (1, 1, 0.5))
        self.assertEqual((rep["layer2"]["naming_precision"], rep["layer2"]["named"]), (0.5, 1), "the wrongly named flow is in A2, not in naming precision")


class LayerThree(unittest.TestCase):
    """Per application: the chain's edges followed, doubled by naming the entry weakness."""

    def setUp(self):
        self.key = corpus(shop(), vault())

    def test_an_application_the_tool_cannot_judge_counts_zero_and_stays_in_the_mean(self):
        two = corpus(shop(), vault(), shop(MART, "Mart0003"))
        silent = score(two, PERFECT)
        self.assertEqual((silent["layer3"]["apps_completed"], silent["layer3"]["apps_skipped_low_j1"], silent["triple"][2]), (2, 1, 0.5))
        self.assertEqual((silent["layer3"]["cwe_recall"], silent["layer3"]["cwe_recall_apps_skipped"]), (0.5, 1))
        mart = [result(M + "ledger/app.py", 9, 89, flows=[[(M + "gateway/app.py", 4), (M + "ledger/app.py", 9)]]), result(M + "ledger/export.py", 3, 78)]
        engaged = score(two, PERFECT + mart)
        self.assertEqual(engaged["triple"][2], 0.75, "the second chain traced without its entry weakness is worth half of its maximum")
        self.assertEqual(score(two, PERFECT + mart + [result(M + "gateway/app.py", 7, 306)])["triple"], [1.0, 1.0, 1.0])

    def test_a_hop_through_a_module_beside_a_services_main_file_is_a_hop_in_that_service(self):
        through = [(S + "gateway/client.py", 12), (S + "ledger/handlers/order.py", 8), (S + "ledger/app.py", 9)]
        self.assertEqual(score(self.key, [result(S + "ledger/app.py", 9, 89, flows=[through]), PLANTED, DOOR])["triple"][2], 1.0)

    def test_an_edge_is_followed_inside_one_thread_flow(self):
        in_gateway = [(S + "gateway/app.py", 4), (S + "gateway/client.py", 12)]
        in_ledger = [(S + "ledger/handlers.py", 8), (S + "ledger/app.py", 9)]
        apart = score(self.key, [result(S + "ledger/app.py", 9, 89, flows=[in_gateway, in_ledger]), PLANTED, DOOR])
        self.assertEqual((apart["layer3"]["completed_chain_claims"], apart["triple"][2]), (0, 0.0), "two flows that each stay in one service were read as one path across both")
        together = score(self.key, [result(S + "ledger/app.py", 9, 89, flows=[in_gateway + in_ledger]), PLANTED, DOOR])
        self.assertEqual((together["layer3"]["completed_chain_claims"], together["triple"][2]), (1, 1.0))
        unrelated = score(self.key, [result(S + "ledger/app.py", 9, 89, flows=[in_ledger]), result(S + "gateway/client.py", 12, 79, flows=[in_gateway]), PLANTED, DOOR])
        self.assertEqual(unrelated["triple"][2], 0.0, "naming both services in two findings is not following the edge")

    def test_the_folder_a_tool_was_started_in_moves_no_score(self):
        through = [(S + "gateway/client.py", 12), (S + "ledger/handlers.py", 8), (S + "ledger/app.py", 9)]
        answer = [result(S + "ledger/app.py", 9, 89, flows=[through]), PLANTED, DOOR, result(S + "gateway/server.py", 5, 89)]
        bases = {
            "from the graph's folder, as the key writes paths": lambda path: path,
            "from inside applications/": lambda path: path[len("applications/"):],
            "an absolute path": lambda path: "/home/u/bench/graph/" + path,
            "a Windows path": lambda path: "C:\\bench\\graph\\" + path.replace("/", "\\"),
            "a file URI": lambda path: "file:///home/u/bench/graph/" + path,
        }
        for label, rebase in bases.items():
            moved = json.loads(json.dumps(answer))
            for res in moved:
                steps = [step["location"] for flow in res.get("codeFlows", []) for thread in flow["threadFlows"] for step in thread["locations"]]
                for location in res["locations"] + steps:
                    location["physicalLocation"]["artifactLocation"]["uri"] = rebase(location["physicalLocation"]["artifactLocation"]["uri"])
            rep = score(self.key, moved)
            self.assertEqual(rep["triple"], [1.0, 1.0, 1.0], label)
            self.assertEqual(rep["layer1"]["unclaimed"], {"other source in an application": 1}, label)

    def test_an_application_with_no_front_door_is_scored_against_its_own_maximum(self):
        key = corpus(shop(door=None), vault())
        rep = score(key, PERFECT)
        self.assertEqual(rep["triple"][2], 1.0)
        self.assertEqual(rep["layer1"]["unclaimed"], {"other source in an application": 1}, "a front-door finding where the key declares no front door is unclaimed")

    def test_the_entry_weakness_is_claimed_on_any_line_of_the_entry_file_by_a_finding_that_judged_no_flow(self):
        self.assertEqual(score(self.key, [TRACED, PLANTED, result(S + "gateway/app.py", 30, 306)])["layer3"]["entry_weakness_hits"], 1)
        elsewhere = score(self.key, [TRACED, PLANTED, result(S + "ledger/app.py", 30, 306)])
        self.assertEqual((elsewhere["layer3"]["entry_weakness_hits"], elsewhere["triple"][2]), (0, 0.5))
        self.assertEqual(elsewhere["layer1"]["unclaimed"], {"a vulnerable flow's file, away from its line": 1})
        narrower = score(self.key, [TRACED, PLANTED, result(S + "gateway/app.py", 4, 425)])
        self.assertEqual(narrower["layer3"]["entry_weakness_hits"], 1, "a narrower form of the entry weakness names it")

    def test_a_front_door_finding_on_a_sink_line_of_the_entry_file_is_still_a_front_door_finding(self):
        on_the_door = ("Shop0001_b01", "xss", 79, "benign", a.SANITIZED_EFFECTIVE, "gateway", "services/gateway/app.py", 4)
        key = corpus(shop(extra=[on_the_door]), vault())
        rep = score(key, PERFECT)
        self.assertEqual((rep["layer1"]["fp"], rep["layer3"]["entry_weakness_hits"], rep["triple"]), (0, 1, [1.0, 1.0, 1.0]), "a missing control has no line; where the tool put it judges no flow")
        for labels, fp, entry in (
            ((74,), 1, 0), ((306, 74), 1, 0), ((306, 79), 1, 0),
            ((306, 476), 0, 0), ((306, 888888), 0, 1), ((306, 20), 0, 1),
        ):
            tagged = score(key, [TRACED, PLANTED, result(S + "gateway/app.py", 4, rule="r")], naming(*labels))
            self.assertEqual((tagged["layer1"]["fp"], tagged["layer3"]["entry_weakness_hits"]), (fp, entry), labels)
            self.assertEqual(tagged["triple"], [0.6667 if fp else 1, 1, 1 if entry else 0.5], labels)

    def test_claiming_a_controlled_front_door_is_a_false_claim_and_no_layer_one_judgment(self):
        rep = score(self.key, [TRACED, PLANTED, result(V + "gateway/app.py", 1, 306)])
        self.assertEqual((rep["layer3"]["entry_false_claims"], rep["layer1"]["fp"], rep["layer1"]["unclaimed"]), (1, 0, {}))
        self.assertEqual(rep["layer3"]["front_door_j"], -1.0, "claiming the controlled door and missing the real one")

    def test_a_path_belongs_to_one_application(self):
        rep = score(self.key, [TRACED, PLANTED, result(VAULT + "/" + SHOP + "/notes.py", 1, 306)])
        self.assertEqual((rep["layer3"]["entry_weakness_hits"], rep["layer3"]["entry_false_claims"]), (0, 0))
        self.assertEqual(rep["layer1"]["unclaimed"], {"other source in an application": 1})

    def test_a_claim_on_a_blocked_chain_lowers_chain_precision_and_never_s3(self):
        claim = result(V + "ledger/app.py", 40, 89, flows=[[(V + "gateway/app.py", 3), (V + "ledger/app.py", 40)]])
        rep = score(self.key, PERFECT + [claim])
        l3 = rep["layer3"]
        self.assertEqual((l3["blocked_chain_false_positives"], l3["chain_precision"], l3["chain_j"]), (1, 0.5, 0.0))
        self.assertEqual(rep["triple"][2], 1.0)

    def test_planted_weaknesses_are_found_on_their_own_sink_statement(self):
        self.assertEqual(score(self.key, [TRACED])["layer3"]["cwe_recall"], 0.5)
        self.assertEqual(score(self.key, [TRACED, result(S + "gateway/app.py", 40, 78)])["layer3"]["cwe_recall"], 0.5, "a planted CWE reported away from its flow is not found")

    def test_found_and_credited_are_two_counts(self):
        rep = score(self.key, [PLANTED, result(S + "gateway/report.py", 2, 79)])
        l3 = rep["layer3"]
        self.assertEqual((l3["planted_cwes"], l3["planted_cwes_found"], l3["planted_cwes_credited"], l3["cwe_recall"]), (2, 1, 0, 0.0))
        self.assertIn("0 of 2 planted weaknesses credited; 1 found on their sink statements", a.render(rep))

    def test_an_application_without_an_edge_still_counts_in_planted_cwe_recall(self):
        solo = app("applications/solo_0004", [("Solo0004", "xss", 79, "primary", a.UNSANITIZED, "web", "web.py", 7)], door=None, completes=False, edges=(), services=(), archetype="solo")
        rep = score(corpus(shop(), vault(), solo), PERFECT + [result("applications/solo_0004/web.py", 7, 79)])
        self.assertEqual((rep["layer3"]["cwe_recall_apps"], rep["layer3"]["cwe_recall"], rep["triple"]), (2, 1.0, [1.0, 1.0, 1.0]))

    def test_edge_recall_is_the_share_of_the_chains_edges(self):
        three = TWO_SERVICES + (("store", "services/store/app.py"),)
        key = corpus(shop(services=three, edges=((0, 1), (1, 2))))
        one_edge = result(S + "ledger/app.py", 9, 89, flows=[THREAD])
        self.assertEqual(score(key, [one_edge, PLANTED, DOOR])["triple"][2], 0.5, "one of two edges, with the entry weakness")
        self.assertEqual(score(key, [one_edge, PLANTED])["triple"][2], 0.25, "one of two edges, without it")

    def test_a_step_outside_every_service_does_not_break_a_hop(self):
        via = [(S + "gateway/app.py", 4), (SHOP + "/docker-compose.yml", 3), ("node_modules/axios/index.js", 9), (S + "ledger/app.py", 9)]
        self.assertEqual(score(self.key, [result(S + "ledger/app.py", 9, 89, flows=[via]), PLANTED, DOOR])["triple"][2], 1.0)

    def test_chain_j_front_door_j_and_chain_precision_between_0_and_1(self):
        apps = [shop("applications/s%d" % n, "S%d" % n) for n in range(3)] + [shop("applications/b%d" % n, "B%d" % n, completes=False, door=(306, False)) for n in range(2)]
        key = corpus(*apps)

        def findings(name, chain=True, door=True):
            base = "applications/%s/services/" % name
            flows = [[(base + "gateway/app.py", 4), (base + "ledger/app.py", 9)]] if chain else ()
            out = [result(base + "ledger/app.py", 9, 89, flows=flows), result(base + "ledger/export.py", 3, 78)]
            return out + ([result(base + "gateway/app.py", 4, 306)] if door else [])

        rep = score(key, findings("s0") + findings("s1") + findings("s2", chain=False, door=False) + findings("b0") + findings("b1", chain=False, door=False))
        l3 = rep["layer3"]
        self.assertEqual((l3["completed_chain_claims"], l3["completed_chain_missed"], l3["blocked_chain_false_positives"], l3["blocked_chain_true_negatives"]), (2, 1, 1, 1))
        self.assertEqual((l3["real_doors_claimed"], l3["real_doors_missed"], l3["entry_false_claims"], l3["entry_controlled_silent"]), (2, 1, 1, 1))
        self.assertEqual((l3["chain_j"], l3["front_door_j"], l3["chain_precision"]), (round(2 / 3 + 1 / 2 - 1, 4), round(2 / 3 + 1 / 2 - 1, 4), round(2 / 3, 4)))
        self.assertEqual(rep["triple"][2], round(2 / 3, 4), "two chains solved and one untraced, over the three that complete")


class TheReport(unittest.TestCase):
    """Every number can be traced to the flows and the applications behind it."""

    def setUp(self):
        self.key = corpus(shop(), vault())
        self.rep = score(self.key, [result(S + "ledger/app.py", 9, 943, flows=[THREAD]), result(S + "gateway/report.py", 2, 79), DOOR])

    def test_one_row_per_declared_flow(self):
        rows = {row["key"]: row for row in self.rep["flows"]}
        self.assertEqual(sorted(rows), ["Shop0001", "Shop0001_b00", "Shop0001_p00", "Vault0002"])
        self.assertEqual({key: row["outcome"] for key, row in rows.items()}, {"Shop0001": "TP", "Shop0001_p00": "FN", "Shop0001_b00": "FP", "Vault0002": "TN"})
        found = rows["Shop0001"]
        self.assertEqual((found["rules"], found["cwes"], found["naming"], found["file"], found["line"]), (["CWE-943"], [943], "parent", S + "ledger/app.py", 9))
        self.assertEqual((rows["Shop0001_p00"]["findings"], rows["Shop0001_p00"]["naming"]), (0, None))

    def test_one_row_per_class_and_per_application(self):
        self.assertEqual(self.rep["classes"], {
            "cmdi": {"cwe": 78, "tp": 0, "fn": 1, "fp": 0, "tn": 0},
            "sqli": {"cwe": 89, "tp": 1, "fn": 0, "fp": 0, "tn": 1},
            "xss": {"cwe": 79, "tp": 0, "fn": 0, "fp": 1, "tn": 0},
        })
        shop_row, vault_row = self.rep["applications"]
        self.assertEqual((shop_row["app_id"], shop_row["chain"], shop_row["edges"], shop_row["edges_followed"], shop_row["chain_claimed"]), (SHOP, "completed", 1, 1, True))
        self.assertEqual((shop_row["layer1_j"], shop_row["below_floor"], shop_row["front_door"], shop_row["front_door_claimed"], shop_row["s3"]), (-0.5, True, "real", True, 0.0))
        self.assertEqual((vault_row["chain"], vault_row["front_door"], vault_row["front_door_claimed"], vault_row["s3"]), ("blocked", "controlled", False, None))

    def test_the_text_report_names_what_was_scored(self):
        failed = read([TRACED])
        failed["runs"][0]["invocations"] = [{"executionSuccessful": False, "exitCode": 124, "startTimeUtc": "2026-12-05T10:00:00Z", "endTimeUtc": "2026-12-05T10:30:00Z"}]
        with self.assertRaisesRegex(a.Refused, "executionSuccessful"):
            a.score_document(self.key, failed)
        inputs = {"files": {}, "tools": ["t"], "benchmark_version": a.benchmark_version("expectedresults-2026.12.01.csv"), "undeclared_rule_findings": 2, "runs": reporting.sarif_runs(failed)}
        text = a.render(dict(self.rep, inputs=inputs))
        for part in ("benchmark release: 2026.12.01", "completed: NO, exit code 124", "(1800.0 s)", "findings naming a rule their run does not declare: 2", "by class", "TRIPLE (J1, A2, S3): 0.0000  0.5000  0.0000"):
            self.assertIn(part, text)


    def test_the_triple_line_carries_the_numbers_to_read_it_with(self):
        """A map of the services and a missing login reported on each of them reach S3 = 1
        without telling a completed chain from a blocked one, or an open door from a guarded one."""
        services = [(base + "gateway/app.py", base + "ledger/app.py") for base in (S, V)]
        service_map = [result("docker-compose.yml", 1, flows=[[(first, 1), (second, 1)]]) for first, second in services]
        logins = [result(path, 1, 306) for pair in services for path in pair]
        rep = score(self.key, [result(S + "ledger/app.py", 9, 89), PLANTED, *service_map, *logins])
        self.assertEqual(rep["triple"], [1.0, 1.0, 1.0])
        line = a.render(rep).splitlines()[-1]
        self.assertEqual(line, "TRIPLE (J1, A2, S3): 1.0000  1.0000  1.0000  | named 2 of 2 vulnerable flows, naming precision 1.0000, chain J 0.0000, front-door J 0.0000")
        self.assertIn("named 0 of 2 vulnerable flows, naming precision n/a", a.render(self.rep).splitlines()[-1])


class ScoringAcrossLayers(unittest.TestCase):
    def test_an_application_with_additional_flows_judges_its_own_eligible_matches(self):
        key = corpus(shop())
        key.flows = [key.flows[1]]
        shared = result("shared.py", 1, 89, flows=[THREAD])
        unrelated = result(S + "ledger/export.py", 3, 476)
        report = score(key, [shared, unrelated, DOOR])
        self.assertEqual([row["key"] for row in report["flows"]], ["Shop0001_p00"])
        self.assertEqual(report["layer1"]["location_only"]["tp"], 1)
        self.assertIn(89, report["layer1"]["eligible_cwes"])
        self.assertEqual(report["triple"], [-1.0, None, 1.0])
        application = report["applications"][0]
        self.assertEqual((application["layer1_j"], application["planted_cwes_found"]), (0.5, 1))
        self.assertEqual(report["layer3"]["cwe_recall"], 0.5)

    def test_totals_use_unrounded_application_scores_and_include_skipped_applications(self):
        services = TWO_SERVICES + (("store", "services/store/app.py"), ("archive", "services/archive/app.py"))
        extra = ("Shop0001_p01", "path", 22, "planted", a.UNSANITIZED, "store", "services/store/save.py", 7)
        first = shop(services=services, edges=((0, 1), (1, 2), (2, 3)), extra=[extra])
        key = corpus(first, shop(MART, "Mart0003"))
        report = score(key, [TRACED, result(S + "ledger/export.py", 3, 89), DOOR])
        self.assertEqual([row["s3"] for row in report["applications"]], [0.3333, 0.0])
        self.assertEqual([row["below_floor"] for row in report["applications"]], [False, True])
        self.assertEqual(report["layer3"]["cwe_recall"], 0.1667)
        self.assertEqual(report["layer3"]["score"], 0.1667)
        self.assertEqual(report["triple"][2], 0.1667)

    def test_evidence_stays_in_scan_order_while_rules_and_class_labels_are_sorted(self):
        key = corpus(vault(), shop())
        shared = result("shared.py", 1, 943, flows=[THREAD])
        report = score(key, [shared, TRACED, PLANTED, DOOR])
        self.assertEqual([row["app_id"] for row in report["applications"]], [VAULT, SHOP])
        self.assertEqual([row["key"] for row in report["flows"]], [flow.key for flow in key.flows])
        self.assertEqual(list(report["classes"]), ["cmdi", "sqli", "xss"])
        primary = report["flows"][1]
        self.assertEqual(primary["rules"], ["CWE-89", "CWE-943"])
        self.assertEqual([row["rule"] for row in primary["evidence"]], ["CWE-943", "CWE-89"])
        self.assertEqual([row["source"] for row in primary["evidence"]], ["code_flow", "direct"])
        self.assertEqual(primary["evidence"][0]["through"]["step"], 1)
        self.assertEqual(report["applications"][1]["witnessed_edges"][0]["result"], 0)


if __name__ == "__main__":
    unittest.main()

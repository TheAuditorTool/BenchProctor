#!/usr/bin/env python3
"""Case attribution, CWE matching, accounting and standalone score arithmetic."""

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
    import score_standalone as s
    from shared import cwe as taxonomy, reporting, sarif_reader
    from _standalone_fixtures import KEY, detect, from_case, hit, macro, place, refusal, sarif, shared_sink


class CaseNames(unittest.TestCase):
    """A case is named by its file, or by the directory a framework routes one case into."""

    def test_the_case_is_found_in_every_layout(self):
        for uri, want in (
            ("testcode/benchmark_test_00001.go", "BenchmarkTest00001"),
            ("src/main/java/org/x/BenchmarkTest00042.java", "BenchmarkTest00042"),
            ("app/api/benchmark_test_00007/route.ts", "BenchmarkTest00007"),
            ("src/routes/benchmark_test_00008/+server.ts", "BenchmarkTest00008"),
            ("benchmark_test_00009/Dockerfile", "BenchmarkTest00009"),
            ("app/api/benchmark_test_00010/[id]/route.ts", "BenchmarkTest00010"),
            ("testcode\\BenchmarkTest00011.cs", "BenchmarkTest00011"),
            ("file:///home/u/x/testcode/benchmark_test_00012.py", "BenchmarkTest00012"),
            ("vendor/helpers.ts", None),
        ):
            self.assertEqual(s.case_and_folder(uri)[0], want, uri)

    def test_two_cases_that_each_own_a_directory_share_one_folder(self):
        _e, detected, _n, folders, _st = detect([hit("app/api/benchmark_test_00001/route.ts"), hit("app/api/benchmark_test_00003/route.ts", "CWE-79")])
        self.assertEqual(detected, {"BenchmarkTest00001", "BenchmarkTest00003"})
        self.assertIsNone(s.mixed_folders(folders))

    def test_a_network_path_keeps_its_host_and_still_names_its_case(self):
        self.assertEqual(s.uri_segments("//server/share/testcode/BenchmarkTest00001.java")[:3], ("", "", "server"))
        self.assertEqual(s.case_and_folder("\\\\server\\share\\testcode\\BenchmarkTest00001.java")[0], "BenchmarkTest00001")

    def test_directory_syntax_cannot_name_a_case_file(self):
        for path in ("testcode/BenchmarkTest00001.java", "src/routes/benchmark_test_00001", "src/routes/benchmark_test_00001/route.ts"):
            for suffix in ("/", "\\", "/.", "/%2e", "/?file=example", "/.#L3"):
                with self.subTest(uri=path + suffix), self.assertRaisesRegex(s.Refused, "directory"):
                    detect([hit(path + suffix)])
        self.assertEqual(detect([hit("src/routes/benchmark_test_00001/route.ts?file=/")])[1], {"BenchmarkTest00001"})


class Detection(unittest.TestCase):
    """A case is detected when a finding on its file names the case's CWE family."""

    def test_a_tool_right_about_every_case_scores_one(self):
        self.assertEqual(macro([hit("testcode/BenchmarkTest00001.java"), hit("testcode/BenchmarkTest00003.java", "CWE-79")]), 1.0)

    def test_a_tool_that_reports_nothing_and_one_that_flags_everything_both_score_zero(self):
        self.assertEqual(macro([]), 0.0)
        everything = [hit("testcode/BenchmarkTest0000%d.java" % n, "CWE-89" if n < 3 else "CWE-79") for n in (1, 2, 3, 4)]
        self.assertEqual(macro(everything), 0.0)

    def test_a_narrower_cwe_of_the_family_detects_the_case(self):
        key = "BenchmarkTest00001,weakrand,true,330\nBenchmarkTest00002,weakrand,false,330\n"
        self.assertEqual(macro([hit("testcode/BenchmarkTest00001.py", "CWE-338")], key=key), 1.0)

    def test_a_different_weakness_under_the_class_does_not_detect_it(self):
        key = "BenchmarkTest00001,weakrand,true,330\nBenchmarkTest00002,weakrand,false,330\n"
        self.assertEqual(macro([hit("testcode/BenchmarkTest00001.py", "CWE-798")], key=key), 0.0)

    def test_a_finding_naming_another_class_is_on_the_case_and_not_a_detection(self):
        _e, detected, _n, _f, stats = detect([hit("testcode/BenchmarkTest00001.java", "CWE-79")])
        self.assertEqual(detected, set())
        self.assertEqual((stats["on_case"], stats["misclassed"]), (1, 1))

    def test_filename_mode_counts_any_finding_on_the_file(self):
        _e, detected, _n, _f, stats = detect([hit("testcode/BenchmarkTest00001.java", "style/long-line")], mode="filename")
        self.assertEqual(detected, {"BenchmarkTest00001"})
        self.assertEqual(stats["misclassed"], 0)

    def test_a_result_on_two_case_files_is_on_both(self):
        both = hit("testcode/BenchmarkTest00001.java")
        both["locations"] += hit("testcode/BenchmarkTest00002.java")["locations"]
        self.assertEqual(detect([both])[1], {"BenchmarkTest00001", "BenchmarkTest00002"})


class SinksInSharedCode(unittest.TestCase):
    """A finding whose sink is in a file no case owns is on the cases its code flows or
    related locations name: the tool followed their data into the shared sink."""

    def test_it_is_on_every_case_its_code_flows_pass_through(self):
        finding = shared_sink(flows=[from_case(1), from_case(2)])
        expected, detected, naming, _f, stats = detect([finding])
        self.assertEqual(detected, {"BenchmarkTest00001", "BenchmarkTest00002"}, "a vulnerable case is credited and its safe twin is charged, as the tool claims both")
        flat = s.flat_scores(s.compute_scores(expected, detected, naming))
        self.assertEqual((flat["tp"], flat["fp"]), (1, 1))
        self.assertEqual((stats["on_case"], stats["on_case_traced"], stats["off_case"]), (1, 1, {}))

    def test_related_locations_name_the_cases_a_tool_printed_no_path_for(self):
        finding = shared_sink(flows=[from_case(1)], related=[("testcode/benchmark_test_00001.py", 2), ("testcode/benchmark_test_00002.py", 2)])
        self.assertEqual(detect([finding])[1], {"BenchmarkTest00001", "BenchmarkTest00002"})
        self.assertEqual(detect([shared_sink(related=[("testcode/benchmark_test_00001.py", 2)])])[1], {"BenchmarkTest00001"})

    def test_it_must_still_name_the_cases_class(self):
        finding = shared_sink(flows=[from_case(3)])
        _e, detected, _n, _f, stats = detect([finding])
        self.assertEqual(detected, set(), "a SQL injection finding traced from a cross-site scripting case does not detect it")
        self.assertEqual((stats["on_case"], stats["misclassed"], stats["misclassed_by"]["other_class"]), (1, 1, 1))

    def test_a_finding_on_a_case_file_is_on_that_case_alone(self):
        finding = hit("testcode/benchmark_test_00001.py", "CWE-89", line=24)
        finding["codeFlows"] = [{"threadFlows": [{"locations": [{"location": place(*step)} for step in from_case(2, "testcode/benchmark_test_00001.py")]}]}]
        finding["relatedLocations"] = [place("testcode/benchmark_test_00002.py", 2)]
        _e, detected, _n, _f, stats = detect([finding])
        self.assertEqual(detected, {"BenchmarkTest00001"})
        self.assertEqual(stats["on_case_traced"], 0)

    def test_a_finding_on_a_case_the_key_does_not_hold_is_not_moved_to_another(self):
        finding = shared_sink(flows=[from_case(1)], uri="testcode/benchmark_test_00099.py")
        _e, detected, _n, _f, stats = detect([finding])
        self.assertEqual(detected, set())
        self.assertEqual((stats["on_case"], stats["off_case"]), (0, {("testcode",): 1}))

    def test_direct_credit_does_not_hide_a_conflicting_trace_or_related_root(self):
        full = s.expected_from_text(KEY)
        scoped, _ = s.apply_scope(full, ["sqli"], [])
        direct = "/alpha/testcode/benchmark_test_00001.py"

        def findings(root):
            step = (root + "/testcode/benchmark_test_00003.py", 3)
            return (shared_sink(uri=direct, flows=[[step]]), shared_sink(uri=direct, related=[step]))

        for item in findings("/beta"):
            with self.subTest(item=item), self.assertRaisesRegex(s.Refused, "more than one folder"):
                s.scan_detections(scoped, sarif([item]), all_cases=full, accept_no_case_findings=True)
        for item in findings("/alpha"):
            detected, _, stats = s.scan_detections(full, sarif([item]), match_mode="filename")
            self.assertEqual(detected, {"BenchmarkTest00001"})
            self.assertEqual(stats["in_scope_attributions"], {"direct": 1, "code_flow": 0, "related_only": 0})

    def test_without_a_path_or_a_related_case_it_stays_off_every_case(self):
        _e, detected, _n, _f, stats = detect([shared_sink(), shared_sink(flows=[[("testcode/app_runtime.py", 302), ("testcode/app_runtime.py", 303)]])])
        self.assertEqual(detected, set())
        self.assertEqual((stats["on_case"], stats["off_case"]), (0, {("testcode",): 2}))


class NamingPrecision(unittest.TestCase):
    """Beside the score: 1.0 for a case named by its class alone, 1/k for one named by k classes."""

    def test_labels_split_over_findings_name_as_many_classes_as_labels_on_one(self):
        path = "testcode/BenchmarkTest00001.py"
        heads = sorted(taxonomy.CWE_FAMILIES)
        merged = [hit(path, "check", properties={"cwe": heads})]
        split = [hit(path, f"CWE-{cwe}", line=line) for line, cwe in enumerate(heads, 1)]
        for results in (merged, split, split[::-1]):
            _e, detected, naming, _f, _st = detect(results)
            self.assertEqual((detected, naming), ({"BenchmarkTest00001"}, {"BenchmarkTest00001": 1 / len(heads)}))
        self.assertEqual(detect(split)[4]["misclassed"], len(heads) - 1)
        repeated = detect([hit(path), hit(path)])
        self.assertEqual((repeated[2], repeated[4]["duplicate_credits"]), ({"BenchmarkTest00001": 1.0}, 1))

    def test_every_finding_on_the_case_counts_however_it_reached_it(self):
        path = "testcode/benchmark_test_00001.py"
        for other in (hit(path, "CWE-78", line=90), shared_sink(flows=[from_case(1)], rule_id="CWE-78"), shared_sink(related=[(path, 2)], rule_id="CWE-78")):
            self.assertEqual(detect([hit(path), other])[2], {"BenchmarkTest00001": 0.5})
        for other in (hit(path, "style/long-line"), hit(path, "CWE-943"), hit(path, "CWE-564"), hit(path, "CWE-78", kind="pass"),
                      hit("testcode/benchmark_test_00002.py", "CWE-78")):
            self.assertEqual(detect([hit(path), other])[2], {"BenchmarkTest00001": 1.0}, other)

    def test_a_finding_naming_three_classes_scores_a_third(self):
        rules = [{"id": "q", "properties": {"tags": ["external/cwe/cwe-089", "external/cwe/cwe-090", "external/cwe/cwe-078"]}}]
        naming = detect([hit("testcode/benchmark_test_00001.go", "q")], rules)[2]
        self.assertAlmostEqual(naming["BenchmarkTest00001"], 1.0 / 3.0)

    def test_it_is_reported_per_category_and_over_every_detection(self):
        rules = [{"id": "q", "properties": {"tags": ["external/cwe/cwe-089", "external/cwe/cwe-090", "external/cwe/cwe-943"]}}]
        expected, detected, naming, _f, _st = detect([hit("testcode/BenchmarkTest00001.py", "q"), hit("testcode/BenchmarkTest00003.py", "CWE-79")], rules)
        per_cat = s.compute_scores(expected, detected, naming)
        self.assertEqual((per_cat["sqli"]["naming"], per_cat["xss"]["naming"]), (0.5, 1.0))
        self.assertEqual(s.naming_precision(per_cat), (0.75, 2))


class Findings(unittest.TestCase):
    """A result is a finding unless SARIF says it is not."""

    def test_which_results_are_findings(self):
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
            ({"suppressions": []}, True),
            ({"baselineState": "unchanged"}, True),
            ({}, True),
        ):
            results = [hit("testcode/BenchmarkTest00001.py", **marks), hit("testcode/BenchmarkTest00002.py", **marks)]
            expected, detected, naming, _f, stats = detect(results)
            flat = s.flat_scores(s.compute_scores(expected, detected, naming))
            self.assertEqual((flat["tp"], flat["fp"]), (1, 1) if counted else (0, 0), marks)
            self.assertEqual((stats["results"], stats["findings"]), (2, 2 if counted else 0), marks)


class CweReading(unittest.TestCase):
    """The CWEs a finding names are every CWE its result carries."""

    def test_a_cwe_kept_in_rule_tags_is_the_findings(self):
        rules = [{"id": "py/sql-injection", "properties": {"tags": ["security", "external/cwe/cwe-089"]}}]
        self.assertEqual(macro([hit("testcode/BenchmarkTest00001.py", "py/sql-injection"), hit("testcode/BenchmarkTest00003.py", "CWE-79")], rules), 1.0)

    def test_a_cwe_taxonomy_is_read_through_a_rule_relationship_and_through_result_taxa(self):
        rules = [{"id": "r", "relationships": [{"target": {"id": "89", "guid": "g-89", "toolComponent": {"name": "CWE"}}, "kinds": ["equal"]}]}]
        taxonomies = [{"name": "CWE", "taxa": [{"id": "89", "guid": "g-89"}, {"id": "79", "guid": "g-79"}]}]
        by_index = hit("testcode/BenchmarkTest00003.py", "plain", taxa=[{"id": "79", "toolComponent": {"index": 0}}])
        document = sarif([hit("testcode/BenchmarkTest00001.py", "r"), by_index], rules + [{"id": "plain"}], taxonomies=taxonomies)
        self.assertEqual(detect(None, document=document)[1], {"BenchmarkTest00001", "BenchmarkTest00003"})

    def test_a_cwe_taxonomy_named_by_its_guid_and_a_taxon_named_by_its_position_are_read(self):
        taxonomies = [{"name": "CAPEC", "guid": "t-capec", "taxa": [{"id": "66"}, {"id": "79"}]},
                      {"name": "CWE", "guid": "t-cwe", "taxa": [{"id": "89"}, {"id": "CWE-79"}]}]
        rules = [{"id": "by-guid", "relationships": [{"target": {"id": "89", "toolComponent": {"guid": "t-cwe"}}, "kinds": ["equal"]}]},
                 {"id": "by-position", "relationships": [{"target": {"index": 1, "toolComponent": {"name": "CWE"}}, "kinds": ["equal"]}]}]
        document = sarif([hit("testcode/BenchmarkTest00001.py", "by-guid"), hit("testcode/BenchmarkTest00003.py", "by-position")], rules, taxonomies=taxonomies)
        self.assertEqual(detect(None, document=document)[1], {"BenchmarkTest00001", "BenchmarkTest00003"})
        both = hit("testcode/BenchmarkTest00003.py", "plain", taxa=[{"index": 1, "toolComponent": {"guid": "t-cwe"}}])
        self.assertEqual(detect(None, document=sarif([both], [{"id": "plain"}], taxonomies=taxonomies))[1], {"BenchmarkTest00003"})

    def test_a_position_in_another_taxonomy_or_in_none_names_no_cwe(self):
        taxonomies = [{"name": "CAPEC", "guid": "t-capec", "taxa": [{"id": "66"}, {"id": "79"}]}, {"name": "CWE", "guid": "t-cwe", "taxa": [{"id": "89"}]}]
        for taxon in ({"index": 1, "toolComponent": {"guid": "t-capec"}}, {"index": 1, "toolComponent": {"name": "CAPEC"}},
                      {"id": "79", "toolComponent": {"guid": "t-capec"}}, {"index": 1}, {"index": 7, "toolComponent": {"name": "CWE"}},
                      {"id": "79", "toolComponent": {"guid": "t-unknown"}}):
            document = sarif([hit("testcode/BenchmarkTest00003.py", "plain", taxa=[taxon])], [{"id": "plain"}], taxonomies=taxonomies)
            self.assertEqual(detect(None, document=document)[1], set(), taxon)

    def test_a_whole_number_written_with_a_fraction_is_that_integer(self):
        text = json.dumps({"version": "2.1.0", "runs": [{"tool": {"driver": {"name": "t"}}, "results": [hit("testcode/BenchmarkTest00001.py")]}]})
        document = s.sarif_from_text(text.replace('"startLine": 3', '"startLine": 3.0')).mutable_copy()
        self.assertEqual(s.result_locations(document["runs"][0]["results"][0], document["runs"][0]), [("testcode/BenchmarkTest00001.py", 3)])
        self.assertIn("startLine is not an integer", refusal(self, s.sarif_from_text, text.replace('"startLine": 3', '"startLine": 3.5')))

    def test_another_taxonomy_is_not_read_as_cwe(self):
        rules = [{"id": "r", "relationships": [{"target": {"id": "89", "toolComponent": {"name": "CAPEC"}}, "kinds": ["equal"]}]}]
        result = hit("testcode/BenchmarkTest00001.py", "r", taxa=[{"id": "89", "toolComponent": {"name": "CAPEC"}}])
        document = sarif([result], rules, taxonomies=[{"name": "CAPEC", "taxa": [{"id": "89", "guid": "g-89"}]}])
        self.assertEqual(detect(None, document=document)[1], set())
        elsewhere = hit("testcode/BenchmarkTest00001.py", "plain", taxa=[{"guid": "g-89", "toolComponent": {"name": "CAPEC"}}])
        document = sarif([elsewhere], [{"id": "plain"}], taxonomies=[{"name": "CWE", "taxa": [{"id": "89", "guid": "g-89"}]}])
        self.assertEqual(detect(None, document=document)[1], set(), "a reference that says it points into another taxonomy was read through its guid")


class RuleOfAResult(unittest.TestCase):
    """A result's rule is one its own run declares, in the tool component the result names."""

    def test_a_rule_another_run_declares_lends_nothing_even_from_a_run_without_results(self):
        def run(results, cwe):
            return {"tool": {"driver": {"name": "t", "rules": [{"id": "shared-rule", "properties": {"cwe": cwe}}]}}, "results": results}

        sql = run([hit("testcode/BenchmarkTest00001.java", "shared-rule")], 89)
        xss = run([hit("testcode/BenchmarkTest00003.java", "shared-rule"), hit("testcode/BenchmarkTest00002.java", "shared-rule")], 79)
        for runs in ([sql, xss], [xss, sql]):
            document = s.sarif_from_text(json.dumps({"version": "2.1.0", "runs": runs}))
            _e, detected, naming, _f, stats = detect(None, document=document)
            self.assertEqual(detected, {"BenchmarkTest00001", "BenchmarkTest00003"})
            self.assertEqual(naming, {"BenchmarkTest00001": 1.0, "BenchmarkTest00003": 1.0})
            self.assertEqual(stats["misclassed"], 1)
        lender = s.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [xss, run([], 89)]}))
        self.assertEqual(detect(None, document=lender)[1], {"BenchmarkTest00003"})

    #: One run whose driver declares X twice (CWE-79 and CWE-90) and whose rule pack declares X (CWE-89) and Y (CWE-78).
    PACK = {"name": "pack", "guid": "g-pack", "rules": [{"id": "X", "properties": {"cwe": 89}}, {"id": "Y", "properties": {"cwe": 78}}]}
    TOOL = {"driver": {"name": "t", "rules": [{"id": "X", "properties": {"cwe": 79}}, {"id": "X", "properties": {"cwe": 90}}]}, "extensions": [PACK]}

    def lent(self, result):
        run = {"tool": self.TOOL, "results": [result]}
        return sarif_reader.cwe_for_result(result, sarif_reader.run_rule_index(run), run)

    def test_the_component_and_the_position_a_result_names(self):
        for label, result, want in (
            ("an id two driver rules carry is ambiguous", {"ruleId": "X"}, set()),
            ("a position among the driver's rules", {"ruleId": "X", "ruleIndex": 1}, {90}),
            ("a rule pack named by position", {"ruleId": "X", "rule": {"toolComponent": {"index": 0}}}, {89}),
            ("a rule pack named by guid", {"ruleId": "X", "rule": {"toolComponent": {"guid": "g-pack"}}}, {89}),
            ("a rule pack confirmed by name", {"ruleId": "X", "rule": {"toolComponent": {"name": "pack", "index": 0}}}, {89}),
            ("a position in a rule pack and no id", {"rule": {"index": 1, "toolComponent": {"index": 0}}}, {78}),
            ("a component the run does not have", {"ruleId": "X", "rule": {"toolComponent": {"index": 5}}}, set()),
            ("a position past the driver's rules", {"ruleId": "X", "ruleIndex": 7}, set()),
            ("an id only a rule pack declares, no component named", {"ruleId": "Y"}, set()),
        ):
            self.assertEqual(self.lent(result), want, label)
        with self.assertRaisesRegex(s.Refused, "component name"):
            self.lent({"ruleId": "X", "rule": {"toolComponent": {"name": "pack"}}})

    def test_a_rule_is_looked_up_in_the_rule_pack_the_result_names_among_several(self):
        packs = [{"name": "pack%d" % n, "rules": [{"id": "X", "properties": {"cwe": cwe}}]} for n, cwe in enumerate((79, 89, 78))]
        run = {"tool": {"driver": {"name": "t", "rules": []}, "extensions": packs}, "results": []}
        index = sarif_reader.run_rule_index(run)
        for position, cwe in enumerate((79, 89, 78)):
            result = {"ruleId": "X", "ruleIndex": 0, "rule": {"id": "X", "index": 0, "toolComponent": {"index": position}}}
            self.assertEqual(sarif_reader.cwe_for_result(result, index, run), {cwe}, position)
        self.assertEqual(sarif_reader.cwe_for_result({"ruleId": "X", "rule": {"toolComponent": {"index": 3}}}, index, run), set(), "a pack the run does not have")

    def test_a_position_and_an_id_that_disagree_name_no_rule(self):
        tool = {"driver": {"name": "t", "rules": [{"id": "sql", "properties": {"cwe": 89}}, {"id": "xss", "properties": {"cwe": 79}}]}}
        result = {"ruleId": "sql", "ruleIndex": 1}
        run = {"tool": tool, "results": [result]}
        index = sarif_reader.run_rule_index(run)
        self.assertEqual(sarif_reader.cwe_for_result(result, index, run), set(), "the rule at the position lent its CWE to a result naming another rule")
        self.assertTrue(sarif_reader.names_undeclared_rule(result, run, index))
        self.assertEqual(sarif_reader.sarif_rule_id(result, run), "sql")
        agreeing = {"ruleId": "xss", "ruleIndex": 1}
        self.assertEqual(sarif_reader.cwe_for_result(agreeing, index, run), {79})

    def test_a_sub_rule_id_names_the_rule_at_its_position(self):
        tool = {"driver": {"name": "t", "rules": [{"id": "CA2101", "properties": {"cwe": 78}}]}}
        result = {"ruleId": "CA2101/1", "ruleIndex": 0}
        run = {"tool": tool, "results": [result]}
        self.assertEqual(sarif_reader.cwe_for_result(result, sarif_reader.run_rule_index(run), run), {78})

    def test_a_rule_named_only_by_its_position_is_reported_by_its_id(self):
        run = {"tool": self.TOOL, "results": []}
        self.assertEqual(sarif_reader.sarif_rule_id({"rule": {"index": 1, "toolComponent": {"index": 0}}}, run), "Y")

    def test_the_report_counts_findings_naming_a_rule_their_run_does_not_declare(self):
        declaring = {"tool": self.TOOL, "results": [{"ruleId": "X"}, {"ruleId": "Y"}, {"ruleId": "X", "ruleIndex": 7}, {"ruleId": "Y", "kind": "pass"}]}
        bare = {"tool": {"driver": {"name": "bare"}}, "results": [{"ruleId": "CWE-89"}]}
        self.assertEqual(reporting.input_metadata({}, {"runs": [declaring, bare]}, "key.csv")["undeclared_rule_findings"], 3)


class Accounting(unittest.TestCase):
    """Every finding is accounted for, and a scan of the wrong place is not scored as silence."""

    def test_findings_off_every_case_are_counted_by_folder(self):
        stats = detect([hit("testcode/benchmark_test_00001.go"), hit("testcode/shared/app_runtime.go"), hit("vendor/lib.go")])[4]
        self.assertEqual((stats["findings"], stats["on_case"], sum(stats["off_case"].values())), (3, 1, 2))
        self.assertEqual(json.loads(json.dumps(s.json_accounting(stats)))["off_case"], [{"folder": "testcode/shared", "count": 1}, {"folder": "vendor", "count": 1}])

    def test_a_scan_with_findings_and_none_on_a_case_is_refused_unless_the_caller_accepts_it(self):
        expected = s.expected_from_text(KEY)
        shared_only = sarif([hit("shared.rs", "detected-jwt-token")])
        said = refusal(self, s.scan_detections, expected, shared_only)
        self.assertIn("1 finding(s), none on a case this answer key names (1 under .)", said)
        self.assertIn("--accept-no-case-findings", said, "the refusal does not say how a scan of the right folder is scored")
        detected, _naming, stats = s.scan_detections(expected, shared_only, accept_no_case_findings=True)
        self.assertEqual((detected, stats["on_case"], stats["accepted_no_case_findings"]), (set(), 0, True))
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            s.print_summary(expected, detected, s.compute_scores(expected, detected, {}), stats=stats)
        self.assertIn("Scored because --accept-no-case-findings says", out.getvalue())

    def test_accepting_changes_nothing_for_a_scan_that_reached_a_case_or_found_nothing(self):
        expected = s.expected_from_text(KEY)
        on_a_case = sarif([hit("testcode/BenchmarkTest00001.py"), hit("shared.rs", "detected-jwt-token")])
        for accept in (False, True):
            detected, _naming, stats = s.scan_detections(expected, on_a_case, accept_no_case_findings=accept)
            self.assertEqual((detected, stats["accepted_no_case_findings"]), ({"BenchmarkTest00001"}, False))
            self.assertEqual(s.scan_detections(expected, sarif([]), accept_no_case_findings=accept)[2]["accepted_no_case_findings"], False)

    def test_findings_that_name_no_cwe_are_counted_and_a_scan_of_nothing_else_says_so(self):
        stats = detect([hit("testcode/BenchmarkTest00001.py", "CWE-89"), hit("testcode/BenchmarkTest00003.py", "style/long-line"), hit("lib/util.py", "py/unused")])[4]
        self.assertEqual((stats["findings"], stats["no_cwe"]), (3, 2))
        expected, detected, naming, _folders, stats = detect([hit("testcode/BenchmarkTest00001.py", "python_lang_avoid_pickle")])
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            s.print_summary(expected, detected, s.compute_scores(expected, detected, naming), stats=stats)
        self.assertIn("Findings naming no CWE: 1 of 1", out.getvalue())
        self.assertIn("No finding of this scan names a CWE", out.getvalue())

    def test_a_finding_on_a_case_that_does_not_name_its_class_is_counted_by_what_it_named(self):
        key = "BenchmarkTest00001,weakhash,true,328\nBenchmarkTest00002,weakhash,false,328\nBenchmarkTest00003,sqli,true,89\nBenchmarkTest00004,sqli,false,89\n"
        results = [
            hit("testcode/BenchmarkTest00001.py", "CWE-327"),
            hit("testcode/BenchmarkTest00003.py", "CWE-704"),
            hit("testcode/BenchmarkTest00003.py", "CWE-79"),
            hit("testcode/BenchmarkTest00003.py", "style/long-line"),
        ]
        _e, detected, _n, _f, stats = detect(results, key=key)
        self.assertEqual(detected, set(), "a parent of the case's CWE names the weakness less specifically than its class, and is no detection")
        self.assertEqual((stats["misclassed"], stats["misclassed_by"]), (4, {"parent": 1, "other_class": 1, "no_class": 2}))
        self.assertEqual(s.uncredited_naming({943}, [89]), "parent")
        self.assertEqual(s.uncredited_naming({327}, [328]), "parent", "CWE-327 heads another class and is a parent of CWE-328: the parent is what it is counted as")

    def test_a_scan_of_several_folders_is_named(self):
        folders = detect([hit("spring/testcode/BenchmarkTest00001.java"), hit("spring-legacy/testcode/BenchmarkTest00003.java", "CWE-79")])[3]
        self.assertIn("under more than one folder", s.mixed_folders(folders))

    def test_one_folder_written_two_ways_is_one_folder(self):
        folders = detect([hit("file:///home/u/java/spring/testcode/BenchmarkTest00001.java"), hit("testcode\\BenchmarkTest00003.java", "CWE-79")])[3]
        self.assertIsNone(s.mixed_folders(folders))

    def test_each_case_has_a_row_with_what_fired_on_it(self):
        expected = s.expected_from_text(KEY)
        fired: dict = {}
        document = sarif([hit("testcode/benchmark_test_00001.go"), hit("testcode/benchmark_test_00002.go"), hit("testcode/benchmark_test_00003.go", "CWE-89")])
        detected = s.read_detections(expected, document, fired=fired)[0]
        rows = {row["test"]: row for row in s.case_results(expected, detected, fired)}
        self.assertEqual((rows["BenchmarkTest00001"]["detected"], rows["BenchmarkTest00001"]["rules"], rows["BenchmarkTest00001"]["cwes"]), (True, ["CWE-89"], [89]))
        self.assertEqual((rows["BenchmarkTest00003"]["detected"], rows["BenchmarkTest00003"]["rules"]), (False, ["CWE-89"]), "a finding of another class is on the case and does not detect it")
        self.assertEqual((rows["BenchmarkTest00004"]["detected"], rows["BenchmarkTest00004"]["rules"]), (False, []))
        counts = s.label_counts(expected, s.compute_scores(expected, detected))
        self.assertTrue(counts["consistent"])
        self.assertEqual((counts["vulnerable"], counts["safe"], counts["tp"], counts["fp"]), (2, 2, 1, 1))


class Arithmetic(unittest.TestCase):
    """Youden's J per category and flat; an undefined rate is n/a, never 0."""

    def test_a_one_sided_category_is_left_out_of_the_macro_average(self):
        key = "BenchmarkTest00001,sqli,true,89\nBenchmarkTest00003,xss,true,79\nBenchmarkTest00004,xss,false,79\n"
        expected = s.expected_from_text(key)
        per_cat = s.compute_scores(expected, {"BenchmarkTest00001", "BenchmarkTest00003"}, {})
        self.assertTrue(per_cat["sqli"]["one_sided"])
        self.assertIsNone(per_cat["sqli"]["score"])
        self.assertEqual(s.averaged_scores(per_cat), {"tpr": 1.0, "fpr": 0.0, "score": 1.0, "categories": 1})

    def test_a_key_with_one_side_only_has_no_score(self):
        expected = s.expected_from_text("BenchmarkTest00001,sqli,true,89\nBenchmarkTest00003,xss,true,79\n")
        per_cat = s.compute_scores(expected, {"BenchmarkTest00001"}, {})
        self.assertIsNone(s.averaged_scores(per_cat)["score"])
        flat = s.flat_scores(per_cat)
        self.assertEqual((flat["tpr"], flat["fpr"], flat["score"]), (0.5, None, None))

    def test_the_rates_per_mount_form(self):
        key = ("BenchmarkTest00001,sqli,true,89,express.router_module\nBenchmarkTest00002,sqli,false,89,express.router_module\n"
               "BenchmarkTest00003,sqli,true,89,express.route_table\nBenchmarkTest00004,sqli,false,89,express.route_table\n")
        rates = s.mount_form_rates(s.expected_from_text(key), {"BenchmarkTest00001"})
        self.assertEqual((rates["express.router_module"]["tpr"], rates["express.route_table"]["tpr"]), (1.0, 0.0))
        self.assertEqual(s.mount_form_rates(s.expected_from_text(KEY), set()), {}, "a folder that wires every case one way has no table")


class SeveralCasesASide(unittest.TestCase):
    """Rates in categories that hold more than one case a side. With one case a side,
    dividing by the count and multiplying by it give the same result, and a wrong sign
    can go unnoticed."""

    KEY = "".join("BenchmarkTest%05d,sqli,%s,89,%s\n" % (n, "true" if n <= 4 else "false", "a.one" if n % 2 else "a.two") for n in range(1, 9)) + "".join(
        "BenchmarkTest%05d,xss,%s,79,fixed\n" % (n, "true" if n <= 10 else "false") for n in range(9, 13)
    )

    def setUp(self):
        hits = [hit("testcode/BenchmarkTest%05d.java" % n) for n in (1, 2, 3, 5)] + [hit("testcode/BenchmarkTest%05d.java" % n, "CWE-79") for n in (9, 11, 12)]
        self.expected, self.detected, self.naming, _folders, _stats = detect(hits, key=self.KEY)
        self.per_cat = s.compute_scores(self.expected, self.detected, self.naming)

    def test_each_category_has_its_own_rates_and_score(self):
        sqli, xss = self.per_cat["sqli"], self.per_cat["xss"]
        self.assertEqual((sqli["tp"], sqli["fn"], sqli["fp"], sqli["tn"]), (3, 1, 1, 3))
        self.assertEqual((sqli["tpr"], sqli["fpr"], sqli["score"]), (0.75, 0.25, 0.5))
        self.assertEqual((xss["tpr"], xss["fpr"], xss["score"]), (0.5, 1.0, -0.5))

    def test_the_flat_counts_are_summed_over_the_categories(self):
        flat = s.flat_scores(self.per_cat)
        self.assertEqual((flat["tp"], flat["fp"], flat["fn"], flat["tn"]), (4, 3, 2, 3))
        self.assertAlmostEqual(flat["tpr"], 4 / 6)
        self.assertAlmostEqual(flat["fpr"], 3 / 6)

    def test_the_rates_per_mount_form_count_safe_cases_too(self):
        rates = s.mount_form_rates(self.expected, self.detected)
        self.assertEqual(sorted(rates), ["a.one", "a.two", "fixed"])
        one, two = rates["a.one"], rates["a.two"]
        self.assertEqual((one["vulnerable"], one["tp"], one["safe"], one["fp"]), (2, 2, 2, 1))
        self.assertEqual((one["tpr"], one["fpr"]), (1.0, 0.5))
        self.assertEqual((two["tpr"], two["fpr"]), (0.5, 0.0))

    def test_naming_precision_is_the_mean_over_a_categorys_detections(self):
        rules = [{"id": "wide", "properties": {"tags": ["CWE-89", "CWE-90"]}}]
        hits = [hit("testcode/BenchmarkTest00001.java"), hit("testcode/BenchmarkTest00002.java", "wide")]
        expected, detected, naming, _folders, _stats = detect(hits, rules, key=self.KEY)
        per_cat = s.compute_scores(expected, detected, naming)
        self.assertEqual(per_cat["sqli"]["naming"], 0.75, "one detection named one class and one named two")
        self.assertEqual(s.naming_precision(per_cat), (0.75, 2))

    def test_the_attributions_are_counted_by_how_the_finding_reached_its_case(self):
        traced = shared_sink(flows=[from_case(2)], related=[("testcode/benchmark_test_00003.py", 2)])
        stats = detect([hit("testcode/BenchmarkTest00001.java"), traced], key=self.KEY)[4]
        self.assertEqual(stats["in_scope_attributions"], {"direct": 1, "code_flow": 1, "related_only": 1})


if __name__ == "__main__":
    unittest.main()

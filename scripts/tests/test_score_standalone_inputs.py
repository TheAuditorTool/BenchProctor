#!/usr/bin/env python3
"""Standalone answer keys, SARIF validation, evidence and command-line behavior."""

from __future__ import annotations

import contextlib
import hashlib
import io
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

with patch.object(sys, "path", [str(Path(__file__).resolve().parent), *sys.path]):
    from _scorer_paths import HERE, SCRIPTS

    sys.path.insert(0, str(SCRIPTS))
    import score_standalone as s
    from shared import cwe as taxonomy, reporting, sarif_reader
    from _standalone_fixtures import KEY, detect, from_case, hit, place, refusal, refused_with, sarif, shared_sink


class RefusedInputs(unittest.TestCase):
    """Nothing is scored from an input the scorer could not read in full."""

    def test_a_file_that_is_not_sarif_2_1_0(self):
        for text, reason in (
            ("this is not json", "is not JSON"),
            ("[]", "holds no array of runs"),
            ("{}", "holds no array of runs"),
            ('{"runs": []}', "gives no SARIF version"),
            ('{"version": "1.0.0", "runs": []}', 'its SARIF version as "1.0.0"'),
        ):
            self.assertIn(reason, refusal(self, s.sarif_from_text, text), text)

    def test_a_property_of_another_type_than_sarif_gives_it_is_named_by_its_place(self):
        location = {"physicalLocation": {"artifactLocation": {"uri": "a.py"}, "region": {"startLine": "seven"}}}
        for runs, place in (
            ([None], "runs[0] is null"),
            ([{"results": {}}], "runs[0].results is not an array"),
            ([{"results": [{"ruleId": 89}]}], "runs[0].results[0].ruleId is not a string"),
            ([{"results": [{"ruleIndex": True}]}], "runs[0].results[0].ruleIndex is not an integer"),
            ([{"results": [{"locations": [location]}]}], "runs[0].results[0].locations[0].physicalLocation.region.startLine is not an integer"),
            ([{"results": [{"codeFlows": [{"threadFlows": [{"locations": [{"location": []}]}]}]}]}], "codeFlows[0].threadFlows[0].locations[0].location is not an object"),
            ([{"tool": {"driver": {"rules": {}}}}], "runs[0].tool.driver.rules is not an array"),
            ([{"invocations": [{"executionSuccessful": ["yes"]}]}], "runs[0].invocations[0].executionSuccessful is not true or false"),
            ([{"invocations": [{"exitCode": "0"}]}], "runs[0].invocations[0].exitCode is not an integer"),
            ([{"tool": {"extensions": [{"rules": [{"id": 7}]}]}}], "runs[0].tool.extensions[0].rules[0].id is not a string"),
        ):
            self.assertIn(place, refusal(self, s.sarif_from_text, json.dumps({"version": "2.1.0", "runs": runs})))

    def test_an_absent_or_null_property_is_fine_and_so_is_a_byte_order_mark(self):
        text = json.dumps({"version": "2.1.0", "runs": [{"tool": None, "results": [{"ruleId": "CWE-89", "properties": None, "suppressions": None, "locations": None}]}]})
        document = s.sarif_from_text(chr(0xFEFF) + text)
        self.assertEqual(s.read_detections(s.expected_from_text(KEY), document)[3]["findings"], 1)

    def test_an_answer_key_row_that_cannot_be_read(self):
        for row, reason in (
            ("BenchmarkTest00005,sqli,yes,89", "holds 'yes', not true or false"),
            ("BenchmarkTest00005,sqli,ture,89", "holds 'ture', not true or false"),
            ("BenchmarkTest00005,sqli,1,89", "holds '1', not true or false"),
            ("BenchmarkTest00005,sqli", "has 2 column(s)"),
            ("BenchmarkTest00005,sqli,true,SQL", "is 'SQL', not a CWE number"),
            ("BenchmarkTest00001,sqli,true,89", "more than once"),
        ):
            text = refusal(self, s.expected_from_text, "BenchmarkTest00001,sqli,true,89\n" + row + "\n", "key.csv")
            self.assertIn(reason, text)
            if "more than once" not in reason:
                self.assertIn("key.csv line 2", text)

    def test_an_answer_key_that_is_not_this_benchmarks_or_not_whole(self):
        flows_key = "# key,category,vulnerable,cwe,kind,truth,app_id,archetype,service,file,line,line_end\nShop0001,sqli,true,89,primary,UNSANITIZED,a,b,c,d.py,9,9\n"
        self.assertIn("score it with score_apps.py", refusal(self, s.expected_from_text, flows_key))
        cut_short = "\n".join(KEY.splitlines()[:-1]) + "\n"
        self.assertIn("says it holds 4 test cases and holds 3", refusal(self, s.expected_from_text, cut_short))
        self.assertIn("holds no case", refusal(self, s.expected_from_text, "# only a comment\n"))

    def test_keys_the_scorer_does_read(self):
        with_mark = s.expected_from_text(chr(0xFEFF) + KEY)
        self.assertEqual(len(with_mark), 4)
        four_columns = s.expected_from_text("BenchmarkTest00001,sqli,TRUE,89\nBenchmarkTest00002,sqli,False,89\n")
        self.assertEqual([(e["vulnerable"], e["mount_form"]) for e in four_columns.values()], [(True, None), (False, None)])
        longer = s.expected_from_text("BenchmarkTest00001,sqli,true,89,fixed,a later column\n")
        self.assertEqual(longer["BenchmarkTest00001"]["mount_form"], "fixed")

    def test_a_scope_the_key_cannot_serve(self):
        expected = s.expected_from_text(KEY)
        self.assertIn("not a category in this answer key: sqlinjection", refusal(self, s.apply_scope, expected, ["sqlinjection"], []))
        self.assertIn("leaves no category", refusal(self, s.apply_scope, expected, [], ["sqli", "xss"]))
        scoped, left_out = s.apply_scope(expected, [], ["xss"])
        self.assertEqual((sorted({e["category"] for e in scoped.values()}), left_out), (["sqli"], ["xss"]))


class CommandLine(unittest.TestCase):
    def run_main(self, *argv):
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            try:
                code = s.main(list(argv))
            except SystemExit as stop:
                code = stop.code
        return code, out.getvalue(), err.getvalue()

    def test_help_is_help(self):
        code, out, _err = self.run_main("--help")
        self.assertEqual(code, 0)
        self.assertIn("--match-mode", out)
        self.assertIn("--accept-no-case-findings", out)

    def test_without_a_csv_answer_key_the_command_line_says_so(self):
        code, _out, err = self.run_main(os.path.join(HERE, "no-such-a.sarif"), os.path.join(HERE, "no-such-b.sarif"))
        self.assertEqual(code, 2)
        self.assertIn("no answer key", err)

    def test_the_answer_key_is_the_one_csv_wherever_it_is(self):
        missing = os.path.join(HERE, "no-such-")
        for argv in ((missing + "a.sarif", missing + "b.sarif", missing + "key.csv"), (missing + "key.csv", missing + "a.sarif")):
            code, _out, err = self.run_main(*argv)
            self.assertEqual(code, 2)
            self.assertIn("no-such-key.csv", err, "the .csv was not read as the answer key")

    def test_a_wrong_command_line_exits_2_and_says_why(self):
        for argv, reason in ((("results.sarif",), "are required"), (("--categories",), "expected one argument"), (("a.sarif", "k.csv", "--category", "sqli"), "unrecognized arguments: --category"),
                             (("a.sarif", "k.csv", "--match-mode", "line"), "invalid choice")):
            code, _out, err = self.run_main(*argv)
            self.assertEqual(code, 2, argv)
            self.assertIn(reason, err, argv)

    def test_a_file_that_cannot_be_read_exits_2_with_one_line(self):
        code, out, err = self.run_main(os.path.join(HERE, "no-such-file.sarif"), os.path.join(HERE, "no-such-key.csv"))
        self.assertEqual((code, out), (2, ""))
        self.assertTrue(err.startswith("score_standalone.py: error: cannot read "), err)
        self.assertEqual(err.count("\n"), 1)

    def test_the_built_in_check_passes(self):
        code, out, _err = self.run_main("--selftest")
        self.assertEqual((code, out.strip()), (0, "SELFTEST PASSED"))

    def test_selftest_cannot_mask_a_scoring_command(self):
        for extra in (("scan.sarif", "key.csv"), ("--categories", "sqli"), ("--match-mode", "filename"),
                      ("--json",), ("--accept-no-case-findings",), ("--selftest",), ("--help",)):
            for argv in (("--selftest", *extra), (*extra, "--selftest")):
                with self.subTest(argv=argv):
                    code, out, err = self.run_main(*argv)
                    self.assertEqual((code, out), (2, ""))
                    self.assertIn("--selftest", err)
                    if "--json" in extra:
                        self.assertEqual(json.loads(err)["refused"]["code"], "INVALID_ARGUMENTS")


class ScoredFromTheCommandLine(unittest.TestCase):
    """A scan that scores exits 0, wherever the answer key is put among the paths."""

    def setUp(self):
        folder = tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None)
        self.addCleanup(folder.cleanup)
        self.key = os.path.join(folder.name, "expectedresults-2026.12.01.csv")
        with open(self.key, "w", encoding="utf-8") as fh:
            fh.write(KEY)
        self.scans = []
        for name, results in (("a.sarif", [hit("testcode/BenchmarkTest00001.java")]), ("b.sarif", [hit("testcode/BenchmarkTest00003.java", "CWE-79"), hit("testcode/BenchmarkTest00004.java", "lint/style")])):
            path = os.path.join(folder.name, name)
            with open(path, "w", encoding="utf-8") as fh:
                json.dump({"version": "2.1.0", "runs": [{"tool": {"driver": {"name": "probe"}}, "results": results}]}, fh)
            self.scans.append(path)

    def test_a_report_is_written_and_the_exit_status_is_0(self):
        for argv in ((*self.scans, self.key), (self.key, *self.scans), (self.scans[0], self.key, self.scans[1])):
            code, out, err = CommandLine().run_main(*argv)
            self.assertEqual((code, err), (0, ""), argv)
            self.assertIn("benchmark release: 2026.12.01", out)
            self.assertIn("Category-Averaged:      +100.0%", out)

    def test_category_counts_rates_and_naming_share_one_table(self):
        for mode in ("cwe", "filename"):
            code, out, err = CommandLine().run_main(*self.scans, self.key, "--match-mode", mode)
            self.assertEqual((code, err), (0, ""))
            table = out.split("SUMMARY")[0].splitlines()
            header, = [line for line in table if line.startswith("Category ")]
            self.assertEqual(header.split(), ["Category", "CWE", "TP", "FP", "FN", "TN", "TPR", "FPR", "J"]
                             + (["Naming"] if mode == "cwe" else []))
            sql, = [line for line in table if line.startswith("sqli ")]
            self.assertEqual(sql.split(), ["sqli", "89", "1", "0", "0", "1", "100.0%", "0.0%", "+100.0%"]
                             + (["1.000"] if mode == "cwe" else []))
            for label in ("Flat", "Macro"):
                row, = [line for line in table if line.startswith(label + " ")]
                self.assertIn("+100.0%" if mode == "cwe" else "+50.0%", row)

    def test_the_json_report_is_json_and_filename_mode_reports_no_naming_precision(self):
        code, out, _err = CommandLine().run_main(*self.scans, self.key, "--json")
        report = json.loads(out)
        self.assertIsNone(report["inputs"]["benchmark_id"])
        self.assertEqual((code, report["category_averaged"]["score"], report["naming_precision"]), (0, 1.0, {"value": 1.0, "detections": 2}))
        code, out, _err = CommandLine().run_main(*self.scans, self.key, "--json", "--match-mode", "filename")
        report = json.loads(out)
        self.assertEqual((code, report["category_averaged"]["score"], report["naming_precision"]), (0, 0.5, None))
        self.assertTrue(all(row["naming"] is None for row in report["categories"].values()))


class ScanIntegrity(unittest.TestCase):
    def test_incomplete_is_distinct_from_completed_empty(self):
        for run in ({}, {"results": None}, {"results": [], "invocations": [{"executionSuccessful": False}]},
                    {"results": [], "externalPropertyFileReferences": {"results": [{"itemCount": 2}]}},
                    {"results": [], "externalPropertyFileReferences": {"driver": {"location": {"uri": "rules"}}}}):
            with self.subTest(run=run), refused_with(self, "EXTERNAL_DATA" if "externalPropertyFileReferences" in run else "INCOMPLETE_SCAN"):
                s.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [{"results": []}, run]}))
        self.assertEqual(sarif([], invocations=[{"executionSuccessful": True, "exitCode": 1}])["runs"][0]["results"], [])
        self.assertFalse(sarif_reader.is_finding({"suppressions": [{"status": None}]}))

    def test_gcc_compilation_failure_even_when_the_invocation_says_success(self):
        for diagnostic in ("fatal error", "error", "internal compiler error"):
            with self.assertRaisesRegex(s.Refused, "GCC"):
                sarif([hit("BenchmarkTest00001.c", diagnostic)], tool={"driver": {"name": "GNU C17"}},
                      invocations=[{"executionSuccessful": True}])
        self.assertTrue(sarif([hit("BenchmarkTest00001.c", "error")]))

    def test_strict_json(self):
        for extra in ('"results":[]', '"value":NaN', '"value":Infinity', '"value":-Infinity', '"value":1e999'):
            with self.subTest(extra=extra), refused_with(self, "INVALID_JSON"):
                s.sarif_from_text('{"version":"2.1.0","runs":[{"results":[],' + extra + '}]}')

    def test_clang_compiler_error_and_numeric_diagnostic_codes(self):
        driver = {"name": "clang", "informationUri": "https://clang.llvm.org/docs/UsersManual.html", "rules": [{"id": "89"}]}
        result = hit("testcode/BenchmarkTest00001.c", "89", ruleIndex=0, level="error")
        with self.assertRaisesRegex(s.Refused, "Clang"):
            sarif([result], tool={"driver": driver})
        self.assertEqual(detect([result])[1], {"BenchmarkTest00001"})
        result["level"] = "warning"
        self.assertFalse(detect(None, document=sarif([result], tool={"driver": driver}))[1])

    def test_base_chain_index_and_dot_segments(self):
        run: dict = {"originalUriBaseIds": {"ROOT": {"uri": "file:///work/a/"}, "BUILD": {"uri": "out/", "uriBaseId": "ROOT"}},
               "artifacts": [{"location": {"uri": "../testcode/BenchmarkTest00001.c", "uriBaseId": "BUILD", "index": 0}}]}
        uri = sarif_reader.artifact_uri({"uri": "", "index": 0}, run)
        self.assertEqual(s.case_and_folder(uri), ("BenchmarkTest00001", ("", "work", "a", "out", "..", "testcode")))
        self.assertEqual(s.uri_segments("/work/./out/%2e%2e/src"), ("", "work", "out", "..", "src"))
        self.assertTrue(s.mixed_folders([s.uri_segments("/work/out/../src"), s.uri_segments("/work/src")]))
        self.assertEqual(s.uri_segments("file:///C:/src"), s.uri_segments("C:\\src"))
        self.assertEqual(s.uri_segments("../../src"), ("..", "..", "src"))
        self.assertTrue(s.mixed_folders([s.uri_segments("/work/a"), s.uri_segments("/prefix/work/a")]))
        for bad in ({"index": 4}, {"index": 0, "uri": "elsewhere.c"}):
            with refused_with(self, "INVALID_ARTIFACT"):
                sarif_reader.artifact_uri(bad, run)
        self.assertEqual(sarif_reader.artifact_uri({"uriBaseId": "missing", "uri": "a.c"}, run), "a.c", "a base the run does not define leaves the path relative")
        self.assertEqual(s.uri_segments("file:///c:/src/a.c"), s.uri_segments("C:\\src\\a.c"))
        run["originalUriBaseIds"]["ROOT"]["uriBaseId"] = "BUILD"
        with refused_with(self, "INVALID_URI"):
            sarif_reader.artifact_uri({"index": 0}, run)

    def test_cached_steps_are_run_local_and_checked(self):
        finding = shared_sink(flows=[from_case(1)])
        thread = finding["codeFlows"][0]["threadFlows"][0]
        cache = thread["locations"]
        thread["locations"] = [{"index": 0}]
        self.assertEqual(detect(None, document=sarif([finding], threadFlowLocations=cache))[1], {"BenchmarkTest00001"})
        for hop in ({"index": 4}, {"index": 0, "location": place("wrong.py")}):
            thread["locations"] = [hop]
            with refused_with(self, "INVALID_TRACE"):
                detect(None, document=sarif([finding], threadFlowLocations=cache))

    def test_symbolic_source_root_is_reported_and_a_declared_root_takes_precedence(self):
        finding = hit("testcode/BenchmarkTest00001.py")
        location = finding["locations"][0]["physicalLocation"]["artifactLocation"]
        location["uriBaseId"] = "%SRCROOT%"
        doc = sarif([finding])
        self.assertEqual(detect(None, document=doc)[1], {"BenchmarkTest00001"})
        self.assertTrue(reporting.sarif_runs(doc)[0]["symbolic_source_root"])
        doc["runs"][0]["originalUriBaseIds"] = {"%SRCROOT%": {"uri": "file:///suite/"}}
        self.assertFalse(reporting.sarif_runs(doc)[0]["symbolic_source_root"])
        self.assertEqual(sarif_reader.artifact_uri(location, doc["runs"][0]), "file:///suite/testcode/BenchmarkTest00001.py")

    def test_guid_selects_one_rule_and_subrule_id_needs_no_index(self):
        rules = [{"id": "R", "guid": "a", "properties": {"cwe_ids": [79]}},
                 {"id": "R", "guid": "b", "properties": {"CWEs": [89]}},
                 {"id": "java/check", "properties": {"cweIds": 78}}]
        run = sarif([], rules)["runs"][0]
        index = sarif_reader.run_rule_index(run)
        self.assertEqual(sarif_reader.cwe_for_result({"ruleId": "R", "rule": {"guid": "a"}}, index, run), {79})
        self.assertEqual(sarif_reader.cwe_for_result({"ruleId": "java/check/1"}, index, run), {78})
        self.assertEqual(sarif_reader.sarif_rule_id({"rule": {"guid": "a"}}, run), "R")
        with refused_with(self, "INVALID_RULE"):
            sarif_reader.cwe_for_result({"ruleIndex": 0, "rule": {"guid": "b"}}, index, run)

    def test_taxonomy_identity_and_whole_tokens(self):
        run = {"taxonomies": [{"name": "MITRE CWE v4.14", "guid": "c", "taxa": [{"id": "89"}]}]}
        ref = {"index": 0, "toolComponent": {"index": 0, "guid": "c", "name": "CWE"}}
        self.assertEqual(sarif_reader.cwe_for_result({"taxa": [ref]}, {}, run), {89})
        for name in ("NOTCWE", "CWE-like", "CAPEC"):
            self.assertFalse(sarif_reader.cwe_for_result({"taxa": [{"id": "89", "toolComponent": {"name": name}}]}, {}, run))
        self.assertFalse(taxonomy.cwes_from_text("notCWE-89 CWE-89xyz CWE-0"))
        self.assertEqual(taxonomy.cwes_from_text("CWE ID 89, CWE:79, CWE-ID: 78, external/cwe/cwe-022"), {89, 79, 78, 22})
        self.assertTrue(s.names_weakness({297}, 295))
        self.assertTrue(s.names_weakness({566}, 639))

    def test_disk_scope_keeps_full_folder_identity_and_accounts_for_every_finding(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder)
            key = root / "key.csv"
            key.write_text(KEY, encoding="utf-8")
            scan = root / "a.sarif"
            scan.write_text(json.dumps(sarif([hit("x/BenchmarkTest00003.py", "CWE-79"), {}])), encoding="utf-8-sig")
            rep = s.score_files(scan, key, include=["sqli"])[0]
            stats = rep["accounting"]
            self.assertEqual((stats["findings"], stats["on_case"], stats["out_of_scope_on_case"], stats["unlocated"], stats["off_case"]), (2, 1, 1, 1, []))
            self.assertEqual((rep["flat"]["score"], rep["flat"]["fn"], len(rep["cases"])), (0, 1, 2))
            self.assertEqual(rep["inputs"]["files"]["sarif"]["sha256"], hashlib.sha256(scan.read_bytes()).hexdigest())
            other = root / "b.sarif.json"
            other.write_text(json.dumps(sarif([hit("y/BenchmarkTest00001.py")])), encoding="utf-8")
            with self.assertRaisesRegex(s.Refused, "more than one folder"):
                s.score_files(root, key, skip=["xss"])
            other.write_text(json.dumps(sarif([shared_sink(related=[("x/BenchmarkTest00001.py", 2)])])), encoding="utf-8")
            rep = s.score_files(root, key, skip=["xss"])[0]
            self.assertEqual((rep["flat"]["tp"], rep["without_related_only"]["flat"]["tp"]), (1, 0))
            self.assertEqual(rep["cases"][0]["evidence"][0]["source"], "related_only")
            contradiction = dict(hit("x/BenchmarkTest00001.py", "A"), rule={"id": "B"})
            other.write_text(json.dumps({"version": "2.1.0", "runs": [{"results": []}, {"results": [hit("x/BenchmarkTest00001.py"), contradiction]}]}), encoding="utf-8")
            self.assertEqual(refusal(self, s.score_files, root, key), "b.sarif.json runs[1].results[1]: contradictory ruleId and rule.id",
                             "a refusal raised while a result is read names its file, its run and the result")


class ValidInputIsRead(unittest.TestCase):
    """What SARIF lets a run leave unsaid is no contradiction: such a scan is read, and
    only a file that contradicts itself is refused."""

    @staticmethod
    def under(base, uri="testcode/BenchmarkTest00001.c", rule_id="CWE-89"):
        finding = hit(uri, rule_id)
        finding["locations"][0]["physicalLocation"]["artifactLocation"]["uriBaseId"] = base
        return finding

    def test_a_base_the_run_does_not_resolve_leaves_its_paths_relative(self):
        for bases in (None, {}, {"SRCROOT": {"description": {"text": "the source root"}}}, {"SRCROOT": {"uri": "src/"}}, {"SRCROOT": {"uri": "suite/", "uriBaseId": "REPO"}}):
            with self.subTest(bases=bases):
                document = sarif([self.under("SRCROOT")], originalUriBaseIds=bases)
                self.assertEqual(detect(None, document=document)[1], {"BenchmarkTest00001"})
                run = reporting.sarif_runs(document)[0]
                self.assertEqual((run["symbolic_source_root"], run["unresolved_base_ids"]), (True, ["SRCROOT"]))
                self.assertTrue(any("paths under SRCROOT are relative to the scanned source tree" in line for line in reporting.run_lines([run])))
        resolved = sarif([self.under("SRCROOT")], originalUriBaseIds={"SRCROOT": {"uri": "file:///work/suite/"}})
        self.assertEqual((reporting.sarif_runs(resolved)[0]["symbolic_source_root"], reporting.sarif_runs(resolved)[0]["unresolved_base_ids"]), (False, []))

    def test_two_scans_under_two_roots_the_runs_resolve_are_still_two_folders(self):
        def run(root, number):
            return {"tool": {"driver": {"name": "probe"}}, "originalUriBaseIds": {"PWD": {"uri": root}}, "results": [self.under("PWD", "testcode/BenchmarkTest%05d.c" % number)]}

        apart = s.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [run("file:///work/a/", 1), run("file:///work/b/", 2)]}))
        self.assertIn("under more than one folder", s.mixed_folders(detect(None, document=apart)[3]))
        together = s.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [run("file:///work/a/", 1), run("file:///work/a/", 2)]}))
        self.assertIsNone(s.mixed_folders(detect(None, document=together)[3]))

    def test_relevance_alone_does_not_imply_membership_even_with_a_named_taxonomy(self):
        cwe = {"name": "CWE", "guid": "FFC64C90-42B6-44CE-8BEB-F6B7DAE649E5"}
        rule: dict = {"id": "FF1001", "relationships": [{"target": {"id": "CWE-89", "toolComponent": cwe}, "kinds": ["relevant"]}]}
        run = {"tool": {"driver": {"name": "Flawfinder", "rules": [rule], "supportedTaxonomies": [cwe]}}, "columnKind": "utf16CodeUnits", "results": [self.under("SRCROOT", rule_id="FF1001")],
               "externalPropertyFileReferences": {"taxonomies": [{"location": {"uri": "https://raw.githubusercontent.com/sarif-standard/taxonomies/main/CWE_v4.4.sarif"}, "guid": cwe["guid"]}]}}
        _e, detected, naming, _f, stats = detect(None, document=s.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [run]})))
        self.assertEqual((detected, naming, stats["no_cwe"]), (set(), {}, 1))
        rule["relationships"][0]["kinds"] = ["superset"]
        self.assertEqual(detect(None, document=s.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [run]})))[1], {"BenchmarkTest00001"})

    def test_a_taxon_only_an_external_taxonomy_can_name_is_refused(self):
        external = {"taxonomies": [{"location": {"uri": "cwe.sarif"}, "guid": "t-cwe"}]}

        def read(taxon):
            return detect(None, document=sarif([hit("testcode/BenchmarkTest00001.py", "plain", taxa=[taxon])], externalPropertyFileReferences=external))[1]

        for taxon in ({"guid": "g-89", "toolComponent": {"name": "CWE"}}, {"index": 4, "toolComponent": {"name": "CWE"}}, {"guid": "g-89"}):
            with self.subTest(taxon=taxon), self.assertRaisesRegex(s.Refused, "kept in an external file"):
                read(taxon)
        self.assertEqual(read({"id": "89", "guid": "g-89", "toolComponent": {"name": "CWE"}}), {"BenchmarkTest00001"}, "a reference that gives the taxon's id needs nothing from the file")
        self.assertEqual(read({"guid": "g-66", "toolComponent": {"name": "CAPEC"}}), set(), "a reference into another taxonomy names no CWE wherever that taxonomy is kept")

    def test_a_reference_into_cwe_is_read_without_the_runs_taxonomy(self):
        declared = [{"name": "CWE", "guid": "t-cwe", "taxa": [{"id": "89", "guid": "g-89"}]}]
        for label, taxon, taxonomies in (
            ("a guid the run does not declare, beside the name", {"id": "89", "toolComponent": {"name": "CWE", "guid": "t-other"}}, declared),
            ("no taxonomy in the run at all", {"id": "89", "toolComponent": {"name": "CWE", "guid": "t-cwe"}}, None),
            ("the name in another letter case, with the taxon's position", {"id": "89", "index": 0, "toolComponent": {"name": "cwe"}}, declared),
            ("a position past the taxonomy's taxa, beside the id", {"id": "89", "index": 5, "toolComponent": {"name": "CWE"}}, declared),
            ("two taxonomies of the name", {"id": "89", "toolComponent": {"name": "CWE"}}, declared + [{"name": "CWE", "guid": "t-2", "taxa": []}]),
            ("the name written out", {"id": "89", "toolComponent": {"name": "Common Weakness Enumeration"}}, [{"name": "Common Weakness Enumeration", "taxa": [{"id": "89"}]}]),
        ):
            document = sarif([hit("testcode/BenchmarkTest00001.py", "plain", taxa=[taxon])], [{"id": "plain"}], taxonomies=taxonomies)
            self.assertEqual(detect(None, document=document)[1], {"BenchmarkTest00001"}, label)

    def test_a_rule_declared_twice_with_the_same_cwes_is_one_rule(self):
        same = [{"id": "sql", "guid": "g", "properties": {"cwe": 89}}, {"id": "sql", "guid": "g", "properties": {"tags": ["CWE-89"]}}]
        run = sarif([], same)["runs"][0]
        index = sarif_reader.run_rule_index(run)
        for result in ({"ruleId": "sql"}, {"rule": {"guid": "g"}}, {"ruleId": "sql", "ruleIndex": 1, "rule": {"guid": "g"}}):
            self.assertEqual(sarif_reader.cwe_for_result(result, index, run), {89}, result)
            self.assertFalse(sarif_reader.names_undeclared_rule(result, run, index), result)
        different = [{"id": "sql", "guid": "g", "properties": {"cwe": 89}}, {"id": "sql", "guid": "g", "properties": {"cwe": 79}}]
        run = sarif([], different)["runs"][0]
        index = sarif_reader.run_rule_index(run)
        for result in ({"ruleId": "sql"}, {"rule": {"guid": "g"}}):
            self.assertEqual(sarif_reader.cwe_for_result(result, index, run), set(), "two rules naming different CWEs under one id or guid: neither is guessed")
            self.assertTrue(sarif_reader.names_undeclared_rule(result, run, index), result)
        self.assertEqual(sarif_reader.cwe_for_result({"ruleIndex": 1, "rule": {"guid": "g"}}, index, run), {79}, "a position says which of the two is meant")

    def test_a_cached_step_may_carry_what_is_its_own(self):
        finding = shared_sink(flows=[from_case(1)])
        thread = finding["codeFlows"][0]["threadFlows"][0]
        cache = thread["locations"]
        thread["locations"] = [{"index": n, "executionOrder": n + 1, "nestingLevel": 0, "importance": "essential"} for n in range(len(cache))]
        self.assertEqual(detect(None, document=sarif([finding], threadFlowLocations=cache))[1], {"BenchmarkTest00001"})
        located = shared_sink(flows=[from_case(2)])
        located["codeFlows"][0]["threadFlows"][0]["locations"][0]["index"] = 0
        self.assertEqual(detect(None, document=sarif([located], threadFlowLocations=[{"executionOrder": 1}]))[1], {"BenchmarkTest00002"}, "an entry that gives no location leaves the step its own")

    def test_gcc_error_diagnostics_cannot_certify_analysis_even_for_promoted_warnings(self):
        gcc = {"driver": {"name": "GNU C17"}}
        for rule, level in (("-Wpedantic", "error"), ("-fpermissive", "error"), ("sorry, unimplemented", None)):
            failed = hit("testcode/BenchmarkTest00001.c", rule) if level is None else hit("testcode/BenchmarkTest00001.c", rule, level=level)
            with self.subTest(rule=rule), self.assertRaisesRegex(s.Refused, "GCC failed to compile this file"):
                sarif([failed], tool=gcc)
        found = [{"id": "89", "toolComponent": {"name": "cwe"}}]
        results = [hit("testcode/BenchmarkTest00001.c", "-Werror=analyzer-double-free", level="error", taxa=found), hit("testcode/BenchmarkTest00003.c", "-Werror", level="error"),
                   hit("testcode/BenchmarkTest00003.c", "-Wpedantic", level="warning")]
        for error in results[:2]:
            with self.assertRaisesRegex(s.Refused, "Analysis completion is unknown"):
                sarif([error], tool=gcc, invocations=[{"executionSuccessful": True}])
        results[0].update(ruleId="-Wanalyzer-double-free", level="warning")
        document = sarif([results[0], results[2]], tool=gcc, taxonomies=[{"name": "CWE", "taxa": [{"id": "89"}]}])
        self.assertEqual(detect(None, document=document)[1], {"BenchmarkTest00001"}, "the analyzer ran: its finding is scored")


class EvidenceIntegrity(unittest.TestCase):
    CASE = "testcode/BenchmarkTest00001.c"
    GUID = "abcd4567-1234-5678-9abc-0123456789ab"

    def test_only_relationships_that_imply_membership_supply_credit(self):
        ref = {"id": "89", "toolComponent": {"name": "CWE"}}
        for kind in ("equal", "superset", "subset", "disjoint", "incomparable", "canFollow", "canPrecede",
                     "willFollow", "willPrecede", "relevant", "unknown", None):
            relation: dict = {"target": ref}
            if kind:
                relation["kinds"] = [kind]
            rules = [{"id": "R", "relationships": [relation]}]
            with self.subTest(kind=kind):
                self.assertEqual(bool(detect([hit(self.CASE, "R")], rules)[1]), kind in ("equal", "superset"))
                self.assertTrue(detect([hit(self.CASE, "R", taxa=[ref])], rules)[1])
                self.assertTrue(detect([hit(self.CASE, "R", properties={"tags": ["CWE-89"]})], rules)[1])
        relation["kinds"] = ["superset", "subset"]
        self.assertTrue(detect([hit(self.CASE, "R")], rules)[1], "a superset that is also a subset is the same weakness, not a contradiction")
        relation["kinds"] = ["equal", "disjoint"]
        with refused_with(self, "INVALID_RULE"):
            detect([hit(self.CASE, "R")], rules)

    def test_valid_guids_ignore_case_in_all_four_lookups(self):
        rule, pack, taxon, taxonomy = [self.GUID[:-1] + digit for digit in "abcd"]
        run: dict = {"tool": {"extensions": [{"guid": pack, "rules": [{"guid": rule, "id": "check", "properties": {"cwe": 89}}]}]},
               "taxonomies": [{"guid": taxonomy, "name": "CWE", "taxa": [{"id": "79", "guid": taxon}]}]}
        ref = {"guid": rule.upper(), "toolComponent": {"guid": pack.upper()}}
        tax = {"guid": taxon.upper(), "toolComponent": {"guid": taxonomy.upper()}}
        index = sarif_reader.run_rule_index(run)
        self.assertEqual(sarif_reader.cwe_for_result({"rule": ref}, index, run), {89})
        self.assertEqual(sarif_reader.cwe_for_result({"taxa": [tax]}, index, run), {79})
        self.assertEqual(sarif_reader.cwe_for_result({"taxa": [dict(tax, index=0)]}, index, run), {79})
        run["taxonomies"][0]["taxa"].append({"id": "89", "guid": taxon.upper()})
        with refused_with(self, "INVALID_TAXON"):
            sarif_reader.run_rule_index(run)

    def test_optional_guid_and_actual_contradictions(self):
        rule = {"id": "R", "properties": {"cwe": 89}}
        result = {"rule": {"id": "R", "index": 0, "guid": self.GUID}}
        run = {"tool": {"driver": {"rules": [rule]}}, "taxonomies": [{"name": "CWE", "taxa": [{"id": "79"}]}]}
        index = sarif_reader.run_rule_index(run)
        self.assertEqual(sarif_reader.cwe_for_result(result, index, run), {89})
        taxon = {"id": "79", "index": 0, "guid": self.GUID, "toolComponent": {"name": "CWE"}}
        self.assertEqual(sarif_reader.cwe_for_result({"taxa": [taxon]}, index, run), {79})
        rule["guid"] = self.GUID[:-1] + "0"
        index = sarif_reader.run_rule_index(run)
        for bad in (result, {"ruleId": "R/sub", "rule": {"id": "R"}}, {"ruleIndex": -1, "rule": {"index": 0}},
                    {"rule": {"toolComponent": {"index": -2}}},
                    {"ruleIndex": 2, "rule": {"index": 3, "toolComponent": {"index": 7}}}):
            with self.subTest(bad=bad), refused_with(self, "INVALID_RULE"):
                sarif_reader.cwe_for_result(bad, index, run)

    def test_external_component_index_keeps_self_contained_ids_only(self):
        run = {"externalPropertyFileReferences": {"taxonomies": [{"location": {"uri": "taxonomy.sarif"}}]}}
        tax = {"toolComponent": {"index": 0}, "index": 4}
        with refused_with(self, "EXTERNAL_DATA"):
            sarif_reader.cwe_for_result({"taxa": [tax]}, {}, run)
        self.assertEqual(sarif_reader.cwe_for_result({"taxa": [dict(tax, id="CWE-89")]}, {}, run), {89})
        self.assertEqual(sarif_reader.cwe_for_result({"taxa": [dict(tax, id="89", toolComponent={"index": 0, "name": "CWE"})]}, {}, run), {89})

    def test_query_fragment_authority_and_escaped_data(self):
        for uri in (self.CASE + "?next=/testcode/BenchmarkTest00002.c", "https://host/" + self.CASE + "#L30"):
            self.assertEqual(detect([hit(uri)])[1], {"BenchmarkTest00001"})
        self.assertEqual(s.uri_segments("/one%3Ftwo/a%23b/%252F"), ("", "one?two", "a#b", "%2F"))
        self.assertEqual(s.uri_segments("file://localhost/c:/a"), s.uri_segments("C:/a"))
        for left, right in (("file:///host/a", "file://host/a"), ("https://host/a", "ssh://host/a"),
                            ("ssh://host/a", "ssh://other/a"), ("//host/x", "/host/x")):
            self.assertTrue(s.mixed_folders([s.uri_segments(left), s.uri_segments(right)]))
        self.assertEqual(s.case_and_folder("testcode/benchmarktest00001.java")[0], "BenchmarkTest00001")
        for uri in ("file:///dir%2fBenchmarkTest00002.c", "file:///dir%5cfile.c", "file://[bad", "data:text/plain,a"):
            with refused_with(self, "INVALID_URI"):
                s.uri_segments(uri)

    def test_bases_are_resolved_before_comparing_indexed_locations(self):
        root = "ssh://host/suite/"
        run: dict = {"originalUriBaseIds": {"root": {"uri": root}, "alias": {"uriBaseId": "root"},
                                      "folder": {"uriBaseId": "alias", "uri": "testcode/"}},
               "artifacts": [{"location": {"uri": self.CASE, "uriBaseId": "root"}}]}
        for location in ({"index": 0, "uri": root + self.CASE},
                         {"index": 0, "uri": "BenchmarkTest00001.c", "uriBaseId": "folder"}):
            self.assertEqual(sarif_reader.artifact_uri(location, run), root + self.CASE)
        with refused_with(self, "INVALID_ARTIFACT"):
            sarif_reader.artifact_uri({"index": 0, "uri": "ssh://other/suite/" + self.CASE}, run)
        run["originalUriBaseIds"]["root"] = {"uriBaseId": "alias"}
        with self.assertRaisesRegex(s.Refused, "cyclic"):
            sarif_reader.artifact_uri({"index": 0}, run)

    def test_cached_step_agreement_is_physical_and_always_checked(self):
        found = shared_sink(flows=[from_case(1)])
        steps = found["codeFlows"][0]["threadFlows"][0]["locations"]
        loc = steps[0]["location"]
        cache = [{"location": {"physicalLocation": {"artifactLocation": {"index": 0}, "region": {"startLine": 22}}}}]
        location = loc["physicalLocation"]["artifactLocation"]
        loc["message"] = {"text": "step details"}
        steps[0]["index"] = 0
        doc = sarif([found], artifacts=[{"location": location}], threadFlowLocations=cache)
        self.assertEqual(detect(None, document=doc)[1], {"BenchmarkTest00001"})
        steps[0]["index"] = 10
        found["locations"] = [place(self.CASE)]
        with self.assertRaisesRegex(s.Refused, "threadFlowLocations"):
            detect([found])

    def test_aliases_count_once_and_all_roots_are_checked(self):
        found = shared_sink(flows=[from_case(1)], related=[("file:///same/testcode/benchmark_test_00001.py", 3)])
        fired: dict = {}
        stats = s.read_detections(s.expected_from_text(KEY), sarif([found]), fired=fired)[3]
        self.assertEqual(stats["in_scope_attributions"], {"direct": 0, "code_flow": 1, "related_only": 0})
        record, = fired["BenchmarkTest00001"]["evidence"]
        self.assertEqual((record["result"], record["at"]["step"]), (0, 0))
        found["relatedLocations"].append(place("file:///other/testcode/benchmark_test_00001.py"))
        with refused_with(self, "MIXED_ROOTS"):
            s.scan_detections(s.expected_from_text(KEY), sarif([found]))

    def test_numbers_are_not_rounded_into_lines_or_indices(self):
        doc = sarif([hit(self.CASE, ruleIndex=0)])
        doc["runs"][0]["results"][0]["locations"][0]["physicalLocation"]["artifactLocation"]["index"] = 0
        for field, value in (("startLine", "8.99999999999999999"), ("index", "1e-400"), ("ruleIndex", "1e99999999")):
            text = json.dumps(doc).replace('"%s": %s' % (field, 3 if field == "startLine" else 0), '"%s": %s' % (field, value))
            with self.subTest(field=field), refused_with(self, "INVALID_JSON" if field == "ruleIndex" else "INVALID_SARIF"):
                s.sarif_from_text(text)
        doc = s.sarif_from_text('{"version":"2.1.0","runs":[{"results":[],"properties":{"n":9007199254740993.0}}]}')
        self.assertEqual(reporting.sarif_runs(doc)[0]["properties"]["run"]["n"], 9007199254740993)

    def test_compiler_id_default_level_override_and_lint_controls(self):
        clang: dict = {"name": "clang", "informationUri": "https://clang.llvm.org/docs/UsersManual.html",
                 "rules": [{"id": "89", "defaultConfiguration": {"level": "error"}}]}
        for diagnostic in ({"rule": {"id": "89"}, "level": "error"}, {"ruleIndex": 0}, {"ruleId": "89"}):
            with self.assertRaisesRegex(s.Refused, "Clang"):
                sarif([diagnostic], tool={"driver": clang})
        override: dict = {"descriptor": {"index": 0}, "configuration": {"level": "warning"}}
        args = {"tool": {"driver": clang}, "invocations": [{"ruleConfigurationOverrides": [override]}]}
        result: dict = {"rule": {"index": 0}, "provenance": {"invocationIndex": 0}}
        self.assertTrue(sarif([result], **args))
        clang["rules"][0]["defaultConfiguration"]["level"] = "warning"
        override["configuration"]["level"] = "error"
        with self.assertRaisesRegex(s.Refused, "Clang"):
            sarif([result], **args)
        self.assertTrue(sarif([dict(result, level="warning")], **args))
        with self.assertRaisesRegex(s.Refused, "clang-diagnostic-error"):
            sarif([hit(self.CASE, "clang-diagnostic-error", level="error")], tool={"driver": {"name": "clang-tidy"}})
        self.assertTrue(sarif([hit(self.CASE, "lint/other", level="error")]))

    def test_invocation_failure_shows_the_first_error_on_one_line(self):
        note = {"level": "error", "message": {"text": "parse\nfailure"}, "locations": [place("shared.mjs")]}
        with self.assertRaisesRegex(s.Refused, "shared.mjs.*parse failure"):
            sarif([], invocations=[{"executionSuccessful": False, "toolConfigurationNotifications": [note]}])
        doc = sarif([], properties={"job": 1}, tool={"properties": {"model": "m"}, "driver": {"properties": {"setting": 3}}},
                    invocations=[{"executionSuccessful": True}] * 2)
        run, = reporting.sarif_runs(doc)
        self.assertEqual(run["properties"], {"run": {"job": 1}, "tool": {"model": "m"}, "driver": {"setting": 3}})
        self.assertIn("2 invocations", reporting.run_lines([run])[0])

    def test_duplicate_or_oversized_counts_and_blank_categories(self):
        for key in ("# 3 test cases\n" + KEY, "# " + "9" * 4500 + " test cases\n" + KEY,
                    KEY.replace("sqli", ""), KEY.replace("sqli,false,89", "sqli,false,79")):
            with refused_with(self, "KEY_COUNT_MISMATCH" if key.startswith("# 3 test cases") else "INVALID_KEY"):
                s.expected_from_text(key)
        for values in ([""], [" "], ["sqli,,xss"]):
            with refused_with(self, "INVALID_SCOPE"):
                s._category_list(values)

    def test_multiple_cases_per_side_macro_and_flat(self):
        key = "".join("BenchmarkTest%05d,sqli,%s,89\n" % (n, "true" if n <= 4 else "false") for n in range(1, 9))
        key += "".join("BenchmarkTest%05d,xss,%s,79\n" % (n, "true" if n <= 10 else "false") for n in range(9, 13))
        cases = s.expected_from_text(key)
        per_cat = s.compute_scores(cases, {"BenchmarkTest%05d" % n for n in (1, 2, 3, 5, 9, 11, 12)})
        self.assertEqual(s.averaged_scores(per_cat), {"tpr": 0.625, "fpr": 0.625, "score": 0.0, "categories": 2})
        self.assertAlmostEqual(s.flat_scores(per_cat)["score"], 4 / 6 - 3 / 6)

    def test_published_key_bytes_and_case_filename_must_match(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            base = Path(folder) / "Benchmarks"
            suite = base / "standalone" / "c" / "standalone"
            suite.mkdir(parents=True)
            key = suite / "key.csv"
            key.write_bytes(KEY.encode())
            checksum = hashlib.sha256(key.read_bytes()).hexdigest()
            routed = "app/api/benchmark_test_00003/route.ts"
            (base / "SHASUMS256.txt").write_text(f"{checksum}  standalone/c/standalone/key.csv\n"
                                                f"{'0' * 64}  standalone/c/standalone/{self.CASE}\n"
                                                f"{'0' * 64}  standalone/c/standalone/testcode/BenchmarkTest00002.c\n"
                                                f"{'0' * 64}  standalone/c/standalone/testcode/BenchmarkTest00004.c\n"
                                                f"{'0' * 64}  standalone/c/standalone/{routed}\n", encoding="utf-8")
            scan = Path(folder) / "out.sarif"
            scan.write_text(json.dumps(sarif([hit(routed, "CWE-79")])), encoding="utf-8")
            self.assertEqual(s.score_files(scan, key)[0]["flat"]["tp"], 1, "a case a framework routes into its own folder is in the suite's file list too")
            scan.write_text(json.dumps(sarif([hit(self.CASE)])), encoding="utf-8")
            self.assertEqual(s.score_files(scan, key)[0]["flat"]["tp"], 1)
            scan.write_text(json.dumps(sarif([hit(self.CASE + "pp")])), encoding="utf-8")
            with self.assertRaisesRegex(s.Refused, "absent from this suite"):
                s.score_files(scan, key)
            key.write_bytes(KEY.replace("sqli,true", "sqli,false").encode())
            with self.assertRaisesRegex(s.Refused, "SHASUMS256"):
                s.score_files(scan, key)

    def test_successful_cli_and_rejected_scope(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            key = Path(folder) / "key.csv"
            key.write_text(KEY, encoding="utf-8")
            scan = Path(folder) / "scan.sarif"
            scan.write_text(json.dumps(sarif([hit(self.CASE)])), encoding="utf-8")
            for args in ((), ("--json",), ("--categories", ""), ("--match-mode", "cwe", "--match-mode", "filename")):
                code, out, err = CommandLine().run_main(str(key), str(scan), *args)
                if args == ("--json",):
                    self.assertEqual((code, json.loads(out)["flat"]["tp"]), (0, 1))
                elif not args:
                    self.assertEqual((code, err), (0, ""))
                    self.assertIn("Category-Averaged:      +50.0%", out)
                else:
                    self.assertEqual((code, out), (2, ""))

    def test_options_may_come_before_the_answer_key(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            key = Path(folder) / "key.csv"
            key.write_text(KEY, encoding="utf-8")
            scan = Path(folder) / "scan.sarif"
            scan.write_text(json.dumps(sarif([hit(self.CASE)])), encoding="utf-8")
            code, out, _err = CommandLine().run_main(str(scan), "--json", str(key))
            self.assertEqual((code, json.loads(out)["flat"]["tp"]), (0, 1))

    def test_a_utf16_file_is_refused_with_the_reason(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            key = Path(folder) / "key.csv"
            key.write_text(KEY, encoding="utf-8")
            scan = Path(folder) / "scan.sarif"
            scan.write_text(json.dumps(sarif([hit(self.CASE)])), encoding="utf-16")
            with self.assertRaisesRegex(s.Refused, "UTF-16"):
                s.score_files(scan, key)


if __name__ == "__main__":
    unittest.main()

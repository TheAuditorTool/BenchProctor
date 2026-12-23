#!/usr/bin/env python3
"""SARIF structure, references and evidence shared by every benchmark."""

from __future__ import annotations

import json
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

with patch.object(sys, "path", [str(Path(__file__).resolve().parent), *sys.path]):
    from _scorer_paths import SCRIPTS

    sys.path.insert(0, str(SCRIPTS))
    from shared import cwe, reporting, sarif_reader as reader
    from shared.errors import Code, Refused
    from shared.release import ReleaseScope


def sarif(results, rules=None, **run):
    """A SARIF 2.1.0 document of one run, read the way the scorer reads a file."""
    run = dict({"tool": {"driver": {"name": "probe", "version": "1.2.3", "rules": rules or []}}, "results": results}, **run)
    return reader.sarif_from_text(json.dumps({"version": "2.1.0", "runs": [run]}))


class RunFacts(unittest.TestCase):
    """The report names the run it scored, so a run that failed does not read as a tool that found nothing."""

    def test_edited_input_cannot_reuse_a_successful_validation(self):
        scan = sarif([{"ruleId": "89"}])
        edited = scan.mutable_copy()
        edited["runs"][0]["invocations"] = [{"executionSuccessful": False}]
        with self.assertRaisesRegex(Refused, "executionSuccessful"):
            reader.validated_runs(edited)
        self.assertNotIn("invocations", scan.contexts[0].run)
        self.assertEqual(reporting.input_metadata({}, scan, "key.csv")["numeric_only_cwe_findings"], 1)

    def test_file_scans_resolve_each_run_once_for_scoring_and_reporting(self):
        def run(cwe):
            return {"tool": {"driver": {"name": "gcc", "rules": [{"id": "check", "properties": {"cwe": cwe}}]}},
                    "results": [{"ruleId": "check"}, {"kind": "open", "ruleId": "unknown", "level": "none"}]}

        documents = [json.dumps({"version": "2.1.0", "runs": [run(cwe)]}) for cwe in (79, 89)]
        with patch.object(reader, "read_text_file", side_effect=documents), \
                patch.object(reader, "run_rule_index", wraps=reader.run_rule_index) as rules, \
                patch.object(reader, "cwe_taxa_by_guid", wraps=reader.cwe_taxa_by_guid) as taxa, \
                patch.object(reader, "_rule_matches", wraps=reader._rule_matches) as matches, \
                patch.object(reader, "unresolved_bases", wraps=reader.unresolved_bases) as bases:
            scan = reader.read_scan(["a.sarif", "b.sarif"])
            self.assertEqual([context.findings[0][3] for context in reader.validated_runs(scan)], [{79}, {89}])
            metadata = reporting.input_metadata({}, scan, "key.csv")
            self.assertEqual(metadata["finding_kinds"], {"open": 2, "fail": 2})
            self.assertEqual(metadata["undeclared_rule_findings"], 2)
            self.assertEqual([run["source"] for run in metadata["runs"]], [{"file": "sarif 1", "run": 0}, {"file": "sarif 2", "run": 0}])
            self.assertEqual((rules.call_count, taxa.call_count, matches.call_count, bases.call_count), (2, 2, 4, 2))

    def test_either_notification_channel_can_invalidate_an_otherwise_successful_run(self):
        for channel in ("toolConfigurationNotifications", "toolExecutionNotifications"):
            for status in ({}, {"executionSuccessful": True}):
                invocation = {channel: [{"level": "error", "message": {"text": "failed to read sources"}}], **status}
                with self.subTest(channel=channel, status=status), self.assertRaisesRegex(Refused, "failed to read sources"):
                    sarif([], invocations=[invocation])
                sarif([{"level": "error"}], invocations=[{channel: [{"level": "warning"}], "exitCode": 1, **status}])

    def test_analysis_and_conversion_failures_are_independently_fatal(self):
        good = {"executionSuccessful": True, "exitCode": 1}
        converter = {"driver": {"name": "converter"}}
        sarif([], invocations=[good], conversion={"tool": converter, "invocation": good})
        sarif([], invocations=[good], conversion={"tool": converter})
        for bad in ({"executionSuccessful": False, "exitCode": 2},
                    {"processStartFailureMessage": "missing program"},
                    {"processStartFailureMessage": "", "executionSuccessful": True},
                    {"toolConfigurationNotifications": [{"level": "error"}]}):
            for converted in (True, False):
                facts = {"invocations": [good], "conversion": {"tool": converter, "invocation": bad}} if converted else {"invocations": [bad]}
                with self.subTest(converted=converted, bad=bad), self.assertRaises(Refused) as raised:
                    sarif([{"ruleId": "CWE-89"}], **facts)
                self.assertEqual(raised.exception.code, Code.INCOMPLETE_SCAN)
                self.assertIn("conversion.invocation" if converted else "invocations[0]", str(raised.exception))
        with self.assertRaisesRegex(Refused, "external conversion") as raised:
            sarif([], externalPropertyFileReferences={"conversion": {"location": {"uri": "other.sarif"}}})
        self.assertEqual(raised.exception.code, Code.EXTERNAL_DATA)

    def test_converter_notifications_use_converter_descriptors_and_reject_downgrades(self):
        converter = {"driver": {"name": "converter", "notifications": [{"id": "n", "defaultConfiguration": {"level": "error"}}]}}
        analyzer = {"driver": {"name": "scanner", "notifications": [{"id": "n"}]}}
        ref = {"id": "n"}
        for override in ({}, {"level": "warning"}):
            invocation = {"toolExecutionNotifications": [{"descriptor": ref, **override}], "executionSuccessful": True}
            with self.subTest(override=override), self.assertRaisesRegex(Refused, "conversion.invocation") as raised:
                sarif([], tool=analyzer, conversion={"tool": converter, "invocation": invocation})
            self.assertEqual(raised.exception.code, Code.INCOMPLETE_SCAN)
            sarif([], tool=converter, conversion={"tool": analyzer, "invocation": invocation})
        promoted = {"descriptor": ref, "configuration": {"level": "error"}}
        with self.assertRaisesRegex(Refused, "conversion.invocation") as raised:
            sarif([], conversion={"tool": analyzer, "invocation": {
                "notificationConfigurationOverrides": [promoted], "toolExecutionNotifications": [{"descriptor": ref}]}})
        self.assertEqual(raised.exception.code, Code.INCOMPLETE_SCAN)

    def test_signal_termination_invalidates_a_pooled_scan(self):
        good = {"results": [{"ruleId": "CWE-89"}], "invocations": [{"executionSuccessful": True, "exitCode": 1}]}
        for field, signal in (("exitSignalName", "SIGKILL"), ("exitSignalNumber", 9)):
            for status in ({}, {"executionSuccessful": True}):
                invocation = {field: signal, **status}
                for bad in ({"invocations": [invocation]}, {"conversion": {"invocation": invocation}}):
                    shards = [json.dumps({"version": "2.1.0", "runs": [run]}) for run in (good, {"results": [], **bad})]
                    with self.subTest(bad=bad), patch.object(reader, "read_text_file", side_effect=shards):
                        with self.assertRaises(Refused) as raised:
                            reader.read_scan(["first.sarif", "last.sarif"])
                        self.assertEqual(raised.exception.code, Code.INCOMPLETE_SCAN)
                        self.assertIn("last.sarif runs[0]", str(raised.exception))
                        self.assertIn(field, str(raised.exception))

    def test_notification_defaults_and_overrides_are_local_to_their_component_and_invocation(self):
        descriptor = {"id": "scan", "defaultConfiguration": {"level": "error"}}
        tool = {"driver": {"name": "probe", "notifications": [{"id": "scan"}]},
                "extensions": [{"name": "pack", "notifications": [descriptor]}]}
        note = {"descriptor": {"id": "scan", "toolComponent": {"index": 0}}, "message": {"text": "bad config"}}
        invocation = {"toolExecutionNotifications": [note], "executionSuccessful": True}
        with self.assertRaisesRegex(Refused, "bad config"):
            sarif([], tool=tool, invocations=[invocation])
        downgrade = {"descriptor": note["descriptor"], "configuration": {"level": "warning"}}
        with self.assertRaisesRegex(Refused, "bad config"):
            sarif([], tool=tool, invocations=[dict(invocation, notificationConfigurationOverrides=[downgrade])])
        invocation["toolExecutionNotifications"] = [{"descriptor": {"id": "scan"}}]
        override = {"descriptor": {"index": 0}, "configuration": {"level": "error"}}
        sarif([], tool=tool, invocations=[{"notificationConfigurationOverrides": [override]}, invocation])
        with self.assertRaisesRegex(Refused, "notification"):
            sarif([], tool=tool, invocations=[dict(invocation, notificationConfigurationOverrides=[override])])
        for invalid in ("Error", "fatal", ""):
            with self.assertRaisesRegex(Refused, "notification"):
                sarif([], invocations=[{"toolExecutionNotifications": [{"level": invalid}]}])

    def test_incomplete_shard_refuses_the_entire_scan_and_names_the_failed_invocation(self):
        good = {"results": [{"ruleId": "CWE-89"}]}
        bad = {"results": [], "invocations": [{"executionSuccessful": True}, {
            "executionSuccessful": True, "toolConfigurationNotifications": [{"level": "error", "message": {"text": "aborted"}}],
        }]}
        documents = [json.dumps({"version": "2.1.0", "runs": runs}) for runs in ([good], [good, bad])]
        with patch.object(reader, "read_text_file", side_effect=documents), self.assertRaises(Refused) as raised:
            reader.read_scan(["first.sarif", "second.sarif"])
        self.assertEqual(raised.exception.code, Code.INCOMPLETE_SCAN)
        self.assertIn("second.sarif runs[1].invocations[1]", str(raised.exception))
        self.assertIn("aborted", str(raised.exception))

    def test_malformed_notifications_stop_the_scan_without_a_traceback(self):
        malformed: list[tuple[Code, dict]] = [
            (Code.INVALID_SARIF, {"toolExecutionNotifications": [{"descriptor": []}]}),
            (Code.INVALID_SARIF, {"toolConfigurationNotifications": [{"descriptor": {"index": True}}]}),
            (Code.INVALID_SARIF, {"notificationConfigurationOverrides": [{"configuration": "error"}]}),
            (Code.INCOMPLETE_SCAN, {"toolExecutionNotifications": [{"level": "error", "message": [], "locations": [42]}]}),
        ]
        for expected, invalid in malformed:
            for where in ({"invocations": [invalid]}, {"conversion": {"invocation": invalid}}):
                with self.subTest(invocation=where), self.assertRaises(Refused) as raised:
                    sarif([], **where)
                self.assertEqual(raised.exception.code, expected)
                with self.subTest(raw=where), self.assertRaises(Refused) as raised:
                    reader.validated_runs({"runs": [{"results": [], **where}]})
                self.assertEqual(raised.exception.code, expected)

    def test_the_tool_its_rule_packs_and_its_invocation(self):
        document = sarif([], extensions=None).mutable_copy()
        run = document["runs"][0]
        run["tool"]["extensions"] = [{"name": "pack-web", "semanticVersion": "1.3.0"}]
        run["invocations"] = [{
            "startTimeUtc": "2026-12-05T10:00:00Z", "endTimeUtc": "2026-12-05T10:01:30.5Z", "executionSuccessful": False, "exitCode": 2,
            "toolExecutionNotifications": [{"level": "error", "message": {"text": "timeout"}}, {"message": {"text": "note"}}],
        }]
        runs = reporting.sarif_runs(document)
        self.assertEqual((runs[0]["version"], runs[0]["rule_packs"]), ("1.2.3", [{"name": "pack-web", "version": "1.3.0"}]))
        invocation = runs[0]["invocations"][0]
        self.assertEqual((invocation["seconds"], invocation["execution_successful"], invocation["error_notifications"]), (90.5, False, 1))
        self.assertTrue(any("completed: NO" in line for line in reporting.run_lines(runs)))
        self.assertEqual(runs[0]["tool"], "probe")

    def test_the_header_leaves_out_what_the_sarif_does_not_state_and_counts_runs_that_read_the_same(self):
        def run(**invocation):
            return {"tool": {"driver": {"name": "t"}}, "invocations": [invocation], "results": []}

        per_file = reporting.sarif_runs({"runs": [run(executionSuccessful=True) for _ in range(48)]})
        self.assertEqual(reporting.run_lines(per_file), ["  48 invocations, each completed: yes, 0 error notification(s)"])
        timed = reporting.sarif_runs({"runs": [run(startTimeUtc="2026-12-05T10:00:00Z", endTimeUtc="2026-12-05T10:00:%02dZ" % n, exitCode=0) for n in range(1, 21)]})
        lines = reporting.run_lines(timed)
        self.assertEqual(len(lines), 8)
        self.assertEqual(lines[0], "  invocation 2026-12-05T10:00:00Z to 2026-12-05T10:00:01Z (1.0 s), completed: not stated, exit code 0, 0 error notification(s)")
        self.assertIn("13 more invocation groups", lines[-1])

    def test_time_stamps(self):
        for stamp, want in (("2026-12-05T10:00:00Z", 1796464800.0), ("2026-12-05T10:00:00", 1796464800.0), ("2026-12-05T12:00:00+02:00", 1796464800.0),
                            ("2026-12-05T10:00:00.1234567Z", 1796464800.1234567), ("2026-13-05T10:00:00Z", None), ("yesterday", None), (None, None)):
            got = reporting._utc_seconds(stamp)
            if want is None:
                self.assertIsNone(got, stamp)
            else:
                self.assertAlmostEqual(got, want, places=6, msg=stamp)

    def test_a_time_stamp_west_of_utc_or_on_a_half_hour(self):
        utc = reporting._utc_seconds("2026-12-05T10:00:00Z")
        self.assertEqual(reporting._utc_seconds("2026-12-05T05:00:00-05:00"), utc)
        self.assertEqual(reporting._utc_seconds("2026-12-05T15:30:00+05:30"), utc)

class ReaderBoundaries(unittest.TestCase):
    def test_numeric_additions_include_mixed_labels_and_preserve_shard_coordinates(self):
        run = sarif([
            {"ruleId": "347", "kind": "pass"},
            {"ruleId": "347", "properties": {"cwe": 476}, "locations": [{}, {}]},
            {"ruleId": "347", "taxa": [{"id": "CWE-347"}]},
            {"ruleIndex": 0},
            {"ruleId": "89/subrule", "properties": {"tags": ["CWE-89"]}},
        ], rules=[{"id": "89", "properties": {"cwe": 79}}]).mutable_copy()["runs"][0]
        docs = [sarif([{"ruleId": "078"}]).mutable_copy(), {"version": "2.1.0", "runs": [{"results": []}, run]}]
        with patch.object(reader, "read_text_file", side_effect=[json.dumps(doc) for doc in docs]):
            scan = reader.read_scan(["one.sarif", "two.sarif"])
        facts = reporting.input_metadata({}, scan, "key.csv")
        self.assertEqual(facts["numeric_only_cwe_findings"], 1)
        self.assertEqual(facts["numeric_cwe_evidence"], [
            {"file": "sarif 1", "run": 0, "result": 0, "cwes": [78]},
            {"file": "sarif 2", "run": 1, "result": 1, "cwes": [347]},
            {"file": "sarif 2", "run": 1, "result": 3, "cwes": [89]},
        ])
        self.assertEqual([row[3] for row in scan.contexts[2].findings], [{347, 476}, {347}, {79, 89}, {79, 89}])
        report = {"scorer": {"name": "check", "version": "3", "sha256": "a" * 64}, "inputs": facts}
        self.assertTrue(any("numeric rule IDs: 3 (1 with no other CWE evidence)" in line for line in reporting.report_header(report)))

    def test_clang_extension_numeric_ids_do_not_depend_on_declaring_rule_metadata(self):
        results = [{"level": "warning", "rule": {"id": "89", "toolComponent": {"index": i}}} for i in (0, 1)]
        for rules in ([], [{"id": "89"}]):
            tool = {"driver": {"name": "clang"}, "extensions": [{"name": "pack", "rules": rules}]}
            context, = sarif(results, tool=tool).contexts
            self.assertEqual([row[3] for row in context.findings], [{89}, set()])
            self.assertEqual(context.numeric_cwe_evidence, ((0, (89,)),))
            self.assertEqual(context.numeric_only_cwe_findings, 1)

    def test_numeric_only_counts_evidence_on_findings_once_before_location_expansion(self):
        rules = [
            {"id": "89"}, {"id": "78", "properties": {"cwe": 78}},
            {"id": "79", "relationships": [{"kinds": ["equal"], "target": {"id": "CWE-79"}}]},
        ]
        results = [
            {"ruleIndex": 0, "locations": [{}, {}]}, {"ruleId": "00090"},
            {"ruleId": "89", "properties": {"tags": ["external/cwe/cwe-089"]}},
            {"ruleId": "89", "taxa": [{"id": "CWE-89"}]},
            {"ruleId": "78"}, {"ruleIndex": 2}, {"ruleId": "CWE-89"},
            {"ruleId": "89", "kind": "pass"}, {"ruleId": "zero"}, {"ruleId": "0"},
        ]
        context, = sarif(results, rules).contexts
        self.assertEqual(context.numeric_only_cwe_findings, 2)
        self.assertEqual([sorted(row[3]) for row in context.findings], [[89], [90], [89], [89], [78], [79], [89], [], []])

    def test_numeric_only_distinguishes_clang_from_extension_rules(self):
        tool = {"driver": {"name": "clang", "rules": [{"id": "89"}]},
                "extensions": [{"name": "analysis", "rules": [{"id": "89"}]}]}
        results = [{"ruleId": "89"}, {"rule": {"index": 0, "toolComponent": {"index": 0}}}]
        context, = sarif(results, tool=tool).contexts
        self.assertEqual(context.numeric_only_cwe_findings, 1)
        self.assertEqual([sorted(row[3]) for row in context.findings], [[], [89]])

    def test_duplicate_rule_order_does_not_change_evidence_origin(self):
        bare = {"id": "89"}
        tagged = {"id": "89", "properties": {"tags": ["CWE-89"]}}
        for order in ([bare, tagged], [tagged, bare]):
            context, = sarif([{"ruleId": "89"}], order).contexts
            self.assertEqual(context.numeric_only_cwe_findings, 0)
            self.assertEqual(context.numeric_cwe_evidence, ())
            selected, = sarif([{"ruleIndex": order.index(bare)}], order).contexts
            self.assertEqual(selected.numeric_only_cwe_findings, 1)
            self.assertEqual(selected.numeric_cwe_evidence, ((0, (89,)),))

    def test_a_known_guid_cannot_be_redirected_to_a_rule_pack_without_a_guid(self):
        def pack(name, number):
            return {"name": name, "rules": [{"id": "r", "properties": {"cwe": number}}]}

        run = {"tool": {"driver": pack("driver", 78), "extensions": [pack("first", 89), dict(pack("second", 79), guid="G")]}}
        index = reader.run_rule_index(run)

        def read(component):
            return reader.cwe_for_result({"rule": {"id": "r", "toolComponent": component}}, index, run)

        for selector in ({"index": 0}, {"index": 2}, {"name": "first"}, {"name": "driver"}):
            with self.subTest(selector=selector), self.assertRaisesRegex(Refused, "component guid"):
                read(dict(selector, guid="G"))
        self.assertEqual(read({"guid": "G"}), {79})
        self.assertEqual(read({"index": 1, "guid": "G", "name": "second"}), {79})
        self.assertEqual(read({"index": 0, "guid": "unlisted"}), {89})

    def test_fractional_properties_never_select_a_rule_or_line(self):
        base = '{"version":"2.1.0","runs":[{"properties":{"score":NUMBER},"results":[]}]}'
        for raw in ("0.99999999999999999", "1e-324", "1e-400", "89.000000000000000001"):
            document = reader.sarif_from_text(base.replace("NUMBER", raw))
            value = document.contexts[0].run["properties"]["score"]
            self.assertIsInstance(value, float)
            self.assertEqual(cwe.cwe_candidates_from_props({"cwe": value}), set())
            json.loads(reporting.json_report(document.mutable_copy()))
            with self.assertRaisesRegex(Refused, "not an integer"):
                reader.sarif_from_text(base.replace("NUMBER", raw).replace("[]", '[{"ruleIndex":' + raw + '}]'))
        for prefix in ("", "-"):
            with self.assertRaisesRegex(Refused, "out-of-range"):
                reader.sarif_from_text(base.replace("NUMBER", prefix + "9" * 309 + ".5"))

    def test_component_name_alone_prefers_the_driver(self):
        def component(cwe):
            return {"name": "analyzer", "rules": [{"id": "r", "properties": {"cwe": cwe}}]}
        run = {"tool": {"driver": component(79), "extensions": [component(89)]}}
        for ref, want in (({"name": "analyzer"}, 79), ({"name": "analyzer", "index": 0}, 89)):
            self.assertEqual(reader.cwe_for_result({"rule": {"toolComponent": ref, "id": "r"}}, reader.run_rule_index(run), run), {want})

    def test_agreeing_on_cwe_does_not_resolve_compiler_severity(self):
        descriptors = [{"id": "check", "defaultConfiguration": {"level": level}} for level in ("error", "warning")]
        for ordered in (descriptors, descriptors[::-1]):
            tool = {"driver": {"name": "gcc", "rules": ordered}}
            with self.assertRaisesRegex(Refused, "severity"):
                sarif([{"ruleId": "check"}], tool=tool)
            sarif([{"ruleId": "check", "ruleIndex": ordered.index(descriptors[1])}], tool=tool)
            with self.assertRaisesRegex(Refused, "GCC failed") as raised:
                sarif([{"ruleId": "check", "ruleIndex": ordered.index(descriptors[0])}], tool=tool)
            self.assertEqual(raised.exception.code, Code.COMPILER_ERROR)

    def test_simultaneous_id_and_guid_use_their_intersection(self):
        rules = [{"id": "plain", "guid": "g", "properties": {"cwe": 79}},
                 {"id": "sql", "guid": "g", "properties": {"cwe": 89}},
                 {"id": "sql", "guid": "other", "properties": {"cwe": 78}}]
        for order in (rules, rules[::-1]):
            run = sarif([], order).contexts[0].run
            index = reader.run_rule_index(run)
            for ref in ({"id": "sql"}, {"guid": "g"}):
                self.assertFalse(reader.cwe_for_result({"rule": ref}, index, run))
            selected = {"rule": {"id": "sql/sub", "guid": "g"}}
            self.assertEqual(reader.cwe_for_result(selected, index, run), {89})

    def test_stale_rule_index_cannot_erase_a_known_id_guid_conflict(self):
        rules = [{"id": "R", "guid": "g", "properties": {"cwe": 79}}]
        for selector in ({"id": "CWE-89", "guid": "g"}, {"id": "R", "guid": "wrong"}):
            for position in ({}, {"index": 0}, {"index": 99}):
                with self.subTest(selector=selector, position=position):
                    with self.assertRaises(Refused) as raised:
                        sarif([{"rule": {**selector, **position}}], rules)
                    self.assertEqual(raised.exception.code, Code.INVALID_RULE)
        run, = sarif([{"rule": {"id": "R/child", "guid": "g", "index": 99}},
                      {"rule": {"id": "CWE-89", "index": 99}}], rules).contexts
        self.assertEqual([row[3] for row in run.findings], [set(), {89}])
        self.assertEqual(run.undeclared_rule_findings, 2)


class ControlCharacters(unittest.TestCase):
    def test_every_c0_control_character_in_a_path_is_refused_and_delete_is_not(self):
        for code in range(32):
            with self.subTest(code=code), self.assertRaisesRegex(Refused, "control character") as raised:
                reader.uri_segments("testcode/a%sb.py" % chr(code))
            self.assertEqual(raised.exception.code, Code.INVALID_URI)
        self.assertEqual(reader.uri_segments("testcode/a\x7fb.py")[-1], "a\x7fb.py")


class WholeNumbers(unittest.TestCase):
    def test_an_integer_is_read_as_the_decimal_reader_reads_it(self):
        for text in ("0", "-0", "7", "-123", "9" * 309, "-" + "9" * 309):
            self.assertEqual(reader._json_int(text), reader._json_number(text))
        for text, message in (("9" * 310, "out-of-range"), ("-" + "9" * 310, "out-of-range"), ("9" * 1025, "too long")):
            for read in (reader._json_int, reader._json_number):
                with self.subTest(digits=len(text), read=read.__name__), self.assertRaisesRegex(ValueError, message):
                    read(text)


class TraceEvidence(unittest.TestCase):
    def test_keep_result_and_thread_positions_across_indexed_and_inline_steps(self):
        def at(uri):
            return {"physicalLocation": {"artifactLocation": {"uri": uri}}}

        run = {"threadFlowLocations": [{"location": at("first.py")}]}
        result = {"codeFlows": [
            {"threadFlows": [{"locations": [{"index": 0}, {}, {"location": at("second.py")}]}]},
            {"threadFlows": [{}, {"locations": [{"location": at("third.py")}]}]},
        ]}
        trace: list[list[dict]] = []
        threads = reader.thread_flows(result, run, trace)
        self.assertEqual(threads, ((("first.py", 0), ("second.py", 0)), (("third.py", 0),)))
        self.assertEqual([(p["code_flow"], p["thread"], p["step"]) for thread in trace for p in thread],
                         [(0, 0, 0), (0, 0, 2), (1, 1, 0)])


class ResultStates(unittest.TestCase):
    def test_invalid_states_are_not_findings(self):
        for state in ({"kind": "Pass"}, {"baselineState": "Absent"}, {"suppressions": [{"status": "Accepted"}]}):
            with self.subTest(state=state), self.assertRaisesRegex(Refused, r"runs\[0\].results\[1\]: invalid"):
                sarif([{}, state])

    def test_a_result_without_a_kind_is_a_fail_at_every_level(self):
        """SARIF 2.1.0 defaults an absent kind to fail. Level is severity, never the kind."""
        results = [{}, *({"level": level} for level in ("error", "warning", "note", "none"))]
        self.assertEqual(reporting.input_metadata({}, sarif(results), "key.csv")["finding_kinds"], {"fail": len(results)})
        self.assertEqual(reporting.input_metadata({}, sarif([{"level": "none", "kind": "informational"}]), "key.csv")["finding_kinds"], {})

    def test_unresolved_kinds_remain_visible(self):
        scan = sarif([{}, {"kind": "open"}, {"kind": "review"}, {"kind": "fail"}, {"kind": "pass"}, {"baselineState": "absent"}])
        self.assertEqual(reporting.input_metadata({}, scan, "key.csv")["finding_kinds"], {"fail": 2, "open": 1, "review": 1})


class CompilerDiagnostics(unittest.TestCase):
    def test_compiler_severity_uses_only_the_identified_invocation(self):
        tool: dict = {"driver": {"name": "clang", "rules": [{"id": "89", "defaultConfiguration": {"level": "error"}}]}}
        override: dict = {"descriptor": {"index": 0}, "configuration": {"level": "warning"}}
        invocation = {"ruleConfigurationOverrides": [override], "executionSuccessful": True}
        result = {"rule": {"id": "89", "index": 0}}
        sarif([result], tool=tool, invocations=[invocation])
        sarif([dict(result, provenance={"invocationIndex": 1})], tool=tool, invocations=[{}, invocation])
        for provenance, invocations in (({}, [invocation, invocation]), ({"invocationIndex": -1}, [invocation])):
            with self.subTest(provenance=provenance), self.assertRaisesRegex(Refused, "Clang"):
                sarif([dict(result, provenance=provenance)], tool=tool, invocations=invocations)
        tool["driver"]["rules"][0]["defaultConfiguration"]["level"] = "warning"
        override["configuration"]["level"] = "error"
        sarif([result], tool=tool, invocations=[invocation, invocation])

    def test_compiler_error_subrules_respect_the_selected_descriptor(self):
        for compiler, parent in (("clang-tidy", "clang-diagnostic-error"), ("gcc", "fatal error")):
            child = parent + "/parse"
            driver = {"name": compiler, "rules": [{"id": parent}]}
            for result in ({"ruleId": child}, {"ruleId": child, "ruleIndex": 0}, {"rule": {"id": child, "index": 0}}):
                with self.subTest(compiler=compiler, result=result), self.assertRaisesRegex(Refused, "Clang|GCC"):
                    sarif([result], tool={"driver": driver})
            driver["rules"] = [{"id": parent}, {"id": child}]
            sarif([{"ruleId": child}, {"ruleIndex": 1}, {"ruleId": child, "ruleIndex": 1}], tool={"driver": driver})
            with self.assertRaisesRegex(Refused, "Clang|GCC"):
                sarif([{"ruleId": child, "ruleIndex": 0}], tool={"driver": driver})
            with self.assertRaisesRegex(Refused, "Clang|GCC"):
                sarif([{"ruleId": child}], tool={"driver": {"name": compiler}})

    def test_frontend_errors_with_explicit_or_inherited_severity(self):
        for name in ("clang", "Clang"):
            for rule_id in ("89", "err_expected"):
                for level in ({}, {"level": "error"}):
                    rule = {"id": rule_id, "defaultConfiguration": {"level": "error"}}
                    driver = {"name": name, "rules": [rule]}
                    with self.subTest(driver=driver, level=level), self.assertRaisesRegex(Refused, "Clang"):
                        sarif([{"ruleId": rule_id, **level}], tool={"driver": driver})
                    run = sarif([{"ruleId": rule_id, "level": "warning"}], tool={"driver": driver}).contexts[0].run
                    self.assertFalse(reader.cwe_for_result(run["results"][0], reader.run_rule_index(run), run))

    def test_analyzer_and_extension_findings_preserve_explicit_cwes(self):
        finding = {"level": "error", "ruleId": "core.Check", "properties": {"cwe": 89}}
        analyzer = {"driver": {"name": "clang", "fullName": "Clang Static Analyzer"}}
        extension = {"driver": {"name": "clang"}, "extensions": [{"name": "pack", "rules": [{"id": "core.Check"}]}]}
        for tool, ref in ((analyzer, {}), (extension, {"toolComponent": {"index": 0}})):
            run = sarif([dict(finding, rule=ref)], tool=tool).contexts[0].run
            self.assertEqual(reader.cwe_for_result(run["results"][0], reader.run_rule_index(run), run), {89})

    def test_unoptioned_gcc_warning_with_unrelated_rules(self):
        tool = {"driver": {"name": "GNU C17", "rules": [{"id": "-Wother"}]}}
        sarif([{}], tool=tool)
        with self.assertRaisesRegex(Refused, "undeclared rule"):
            sarif([{"ruleId": "unknown"}], tool=tool)
        with self.assertRaisesRegex(Refused, "GCC"):
            sarif([{"level": "error"}], tool=tool)


class ThreadOrder(unittest.TestCase):
    def test_unknown_order_neither_overrides_a_known_order_nor_resets_the_sequence(self):
        def read(cache, *steps):
            run = {"threadFlowLocations": [{"executionOrder": cache}]}
            reader.thread_flows({"codeFlows": [{"threadFlows": [{"locations": steps}]}]}, run)

        read(3, {"executionOrder": 2}, {"index": 0}, {}, {"executionOrder": 4})
        for cache, step in ((-1, {"index": 0}), (3, {"executionOrder": -1}), (-1, {"index": 0, "executionOrder": -1}),
                            (3, {"index": 0, "executionOrder": -1}), (-1, {"index": 0, "executionOrder": 3})):
            with self.subTest(cache=cache, step=step):
                read(cache, {"executionOrder": 2}, step, {"executionOrder": 4})
                with self.assertRaises(Refused) as raised:
                    read(cache, {"executionOrder": 2}, step, {"executionOrder": 1})
                self.assertEqual(raised.exception.code, Code.INVALID_TRACE)
        for cache, inline in ((-1, 3), (3, -1)):
            with self.assertRaisesRegex(Refused, "executionOrder"):
                read(cache, {"index": 0, "executionOrder": inline}, {"executionOrder": 3})
        with self.assertRaisesRegex(Refused, "executionOrder"):
            read(3, {"index": 0}, {}, {"executionOrder": 2})
        with self.assertRaisesRegex(Refused, "executionOrder"):
            read(-2, {"index": 0})

    def test_orders_are_local_to_each_thread(self):
        run = {"threadFlowLocations": [{"executionOrder": 4}]}

        def read(steps):
            thread = {"locations": steps}
            return reader.thread_flows({"codeFlows": [{"threadFlows": [thread, thread]}]}, run)

        read([{"executionOrder": 0}, {}, {"index": 0}])
        for invalid in (False, 0.5, "1"):
            with self.subTest(order=invalid), self.assertRaisesRegex(Refused, "executionOrder"):
                read([{"executionOrder": invalid}])
        for steps in ([{"executionOrder": -2}], [{"executionOrder": 4}, {"index": 0}],
                      [{"index": 0}, {}, {"executionOrder": 3}], [{"index": 0, "executionOrder": 1}]):
            with self.subTest(steps=steps), self.assertRaisesRegex(Refused, "executionOrder"):
                read(steps)


class ArtifactPaths(unittest.TestCase):
    def test_parent_path_cannot_hide_behind_a_basename(self):
        self.assertEqual(reader.conflicting_roots([(), ("x", "..")]), ((), ("x", "..")))
        self.assertIsNone(reader.conflicting_roots([(), ("x", "testcode")]))

    def test_hashes_and_inventory_are_run_local_and_keep_nonjudging_evidence_separate(self):
        def at(uri):
            return {"physicalLocation": {"artifactLocation": {"uri": uri}}}
        doc = sarif([{"locations": [at("a")], "relatedLocations": [at("other")], "analysisTarget": {"uri": "target"}},
                     {"locations": [at("suppressed")], "suppressions": [{"status": "accepted"}]},
                     {"locations": [{"physicalLocation": {"artifactLocation": {"index": 1, "uri": "inline"}}}]}],
                    originalUriBaseIds={"BASE": {"uri": "file:///root/"}},
                    artifacts=[{"location": {"uri": "case", "uriBaseId": "BASE"}, "hashes": {"sha-256": "A" * 64}},
                               {"hashes": {"SHA256": "b" * 64}}, {"location": {"uri": "vendor.zip"}},
                               {"parentIndex": 2, "location": {"uri": "/case"}, "hashes": {"sha-256": "c" * 64}},
                               {"location": {"uri": "jar:vendor.zip!file"}}])
        second = {"artifacts": [{"location": {"uri": "second"}, "hashes": {"sha-256": "d" * 64}}], "results": []}
        with patch.object(reader, "read_text_file", side_effect=[
                json.dumps(doc.mutable_copy()), json.dumps({"version": "2.1.0", "runs": [second]})]):
            combined = reader.read_scan(["first.sarif", "second.sarif"])
        self.assertEqual(set(reader.artifact_hashes(combined)), {
            ("file:///root/case", "a" * 64), ("inline", "b" * 64), ("second", "d" * 64),
        })
        self.assertTrue({"file:///root/case", "other", "target", "suppressed", "vendor.zip"} <= set(reader.inventory_paths(doc)))
        self.assertEqual(doc.contexts[0].artifact_paths, ("file:///root/case", "vendor.zip", "target"))
        self.assertNotIn("/case", set(reader.inventory_paths(doc)))
        self.assertEqual([row[0] for row in doc.contexts[0].findings], [0, 2])

    def test_directory_evidence_is_rejected_across_all_location_forms(self):
        uri = "file:///tree/testcode/BenchmarkTest00001"
        for role in ("directory", "repositoryRoot"):
            artifact = {"roles": [role], "location": {"uri": uri}}
            for ref in ({"index": 0}, {"index": 0, "uri": uri}, {"uri": uri}, {"uri": "/tree/./testcode/%42enchmarkTest00001"},
                        {"uriBaseId": "ROOT", "uri": "testcode/BenchmarkTest00001"}):
                loc = {"physicalLocation": {"artifactLocation": ref}}
                direct = {"locations": [loc]}
                related = {"relatedLocations": [loc]}
                trace = {"codeFlows": [{"threadFlows": [{"locations": [{"location": loc}]}]}]}
                cached = {"codeFlows": [{"threadFlows": [{"locations": [{"index": 0}]}]}]}
                for finding in (direct, related, trace, cached):
                    with self.subTest(role=role, ref=ref, finding=finding):
                        with self.assertRaises(Refused) as raised:
                            sarif([finding], artifacts=[artifact], originalUriBaseIds={"ROOT": {"uri": "file:///tree/"}},
                                  threadFlowLocations=[{"location": loc}] if finding is cached else [])
                        self.assertEqual(raised.exception.code, Code.INVALID_ARTIFACT)

    def test_directory_base_is_valid_and_regular_extensionless_file_remains_a_file(self):
        folder = {"roles": ["directory", "analysisTarget"], "location": {"uri": "/tree/testcode"}}
        file = {"roles": ["resultFile"], "location": {"uri": "Makefile", "uriBaseId": "SRC"}}
        loc = {"physicalLocation": {"artifactLocation": {"index": 1}}}
        result = {"locations": [loc], "analysisTarget": {"index": 0}}
        run, = sarif([result], artifacts=[folder, file], originalUriBaseIds={"SRC": {"index": 0}}).contexts
        self.assertEqual(reader.result_locations(result, run.run), [("/tree/testcode/Makefile", 0)])
        self.assertEqual(run.artifact_paths, ("/tree/testcode/Makefile",))
        self.assertEqual(run.inventory_paths, ("/tree/testcode/Makefile",))
        directory_loc = {"physicalLocation": {"artifactLocation": {"index": 0, "uri": "other"}}}
        with self.assertRaises(Refused) as raised:
            sarif([{"locations": [directory_loc]}], artifacts=[{"roles": ["directory"]}])
        self.assertEqual(raised.exception.code, Code.INVALID_ARTIFACT)

    def test_excluded_locations_and_directory_targets_supply_no_file_evidence(self):
        directory = {"location": {"uri": "file:///src/build"}, "roles": ["directory"]}
        alias = {"uri": "/src/./build"}
        for ref in ({"index": 0}, alias, dict(alias, index=0)):
            loc = {"physicalLocation": {"artifactLocation": ref}}
            excluded = {"kind": "pass", "locations": [loc], "relatedLocations": [loc], "analysisTarget": ref}
            run, = sarif([excluded, {"analysisTarget": ref}], artifacts=[directory]).contexts
            self.assertEqual(run.inventory_paths, ())
            self.assertEqual(run.artifact_paths, ())
            self.assertEqual(len(run.findings), 1)
            self.assertEqual(reader.result_locations(run.findings[0][1], run.run), [])
        with self.assertRaises(Refused) as raised:
            sarif([{"analysisTarget": {"index": 0, "uri": "different.c"}}], artifacts=[directory])
        self.assertEqual(raised.exception.code, Code.INVALID_ARTIFACT)

    def test_file_and_directory_claims_must_not_conflict(self):
        directory = {"location": {"uri": "file:///src/build/"}, "roles": ["directory"]}
        file = {"location": {"uri": "/src/build"}, "roles": ["resultFile"]}
        for artifacts in ([directory, file], [file, directory], [dict(directory, roles=["directory", "tracedFile"])]):
            with self.subTest(artifacts=artifacts):
                with self.assertRaises(Refused) as raised:
                    sarif([], artifacts=artifacts)
                self.assertEqual(raised.exception.code, Code.INVALID_ARTIFACT)
        for item in ({"roles": "directory"}, {"roles": [False]}):
            with self.assertRaises(Refused) as raised:
                sarif([], artifacts=[item])
            self.assertEqual(raised.exception.code, Code.INVALID_SARIF)

    def test_an_analysis_target_can_disprove_but_cannot_assign_source_ownership(self):
        for folder, source in ((("standalone", "python", "flask"), "testcode/benchmark_test_00335.py"),
                               (("applications", "express_ts-flask"), "applications/shop/services/ledger/metric_ingest.py")):
            scope = ReleaseScope(folder)
            suite = "Benchmarks/" + "/".join(folder) + "/"
            other = suite[:-1] + "-other/"
            bases = {"FOREIGN": {"uri": other}}
            for target in ({"uri": other + source}, {"uri": source, "uriBaseId": "FOREIGN"}):
                doc = sarif([{"analysisTarget": target}], originalUriBaseIds=bases)
                artifacts = reader.ArtifactScope(scope, doc.contexts)
                self.assertEqual(reader.result_locations(doc.contexts[0].findings[0][1], doc.contexts[0].run), [])
                parts = tuple(source.split("/"))
                artifacts.check(suite + source, parts)
                artifacts.check("unrelated.py", ("unrelated.py",))
                for spelling in (source, parts[-1], "/src/" + source):
                    with self.subTest(target=target, spelling=spelling):
                        with self.assertRaises(Refused) as raised:
                            artifacts.check(spelling, parts)
                        self.assertEqual(raised.exception.code, Code.WRONG_BENCHMARK)

    def test_driver_and_extension_taxa_require_well_formed_descriptors(self):
        fields: list[dict[str, object]] = [{"id": 79}, {"name": []}, {"guid": 9}]
        for field in fields:
            component = {"name": "CWE", "taxa": [field]}
            for tool in ({"driver": component}, {"driver": {"name": "scanner"}, "extensions": [component]}):
                with self.assertRaises(Refused) as raised:
                    sarif([], tool=tool)
                self.assertEqual(raised.exception.code, Code.INVALID_SARIF)

    def test_invalid_sha256_and_conflicting_aliases_cannot_silently_lose_the_digest(self):
        for hashes in ({"sha-256": "abc"}, {"sha-256": True}, {"sha-256": "a" * 64, "SHA256": "b" * 64}):
            with self.subTest(hashes=hashes), self.assertRaisesRegex(Refused, "SHA-256") as raised:
                list(reader.artifact_hashes(sarif([], artifacts=[{"location": {"uri": "case.py"}, "hashes": hashes}])))
            self.assertEqual(raised.exception.code, Code.INVALID_ARTIFACT)

    def test_an_unindexed_finding_cannot_hide_a_contradictory_artifact_index(self):
        uri = "testcode/benchmark_test_00003.py"
        result = {"ruleId": "CWE-347", "locations": [{"physicalLocation": {"artifactLocation": {"uri": uri}}}]}
        for hashes in ({}, {"sha-256": "a" * 64}):
            artifact = {"location": {"uri": uri, "index": 1}, "hashes": hashes}
            with self.subTest(hashes=hashes):
                with self.assertRaises(Refused) as raised:
                    sarif([result], artifacts=[artifact, {"location": {"uri": "other.py"}}])
                self.assertEqual(raised.exception.code, Code.INVALID_ARTIFACT)
                self.assertIn("artifacts[0]", str(raised.exception))
        doc = sarif([result], artifacts=[{"location": {"uri": uri, "index": 0}, "hashes": {"sha-256": "a" * 64}}])
        self.assertEqual(list(reader.artifact_hashes(doc)), [(uri, "a" * 64)])

    def test_an_indexed_digest_cannot_change_its_path_in_nonjudging_metadata(self):
        artifact = {"location": {"uri": "src/case.c"}, "hashes": {"sha-256": "a" * 64}}
        with self.assertRaises(Refused) as raised:
            sarif([{"analysisTarget": {"index": 0, "uri": "other.c"}}], artifacts=[artifact])
        self.assertEqual(raised.exception.code, Code.INVALID_ARTIFACT)
        jar = dict(artifact, location={"uri": "jar:file:///lib.jar!/a"})
        self.assertEqual(list(reader.artifact_hashes(sarif([], artifacts=[jar]))), [])

    def test_child_bases_cannot_replace_a_parent_suite(self):
        root = "https://host/Benchmarks/standalone/python/flask-legacy/"
        reference = {"uri": "benchmark_test_00001.py", "uriBaseId": "SRC"}
        for child in ("/testcode/", r"\testcode", "file:///testcode/", "//other/testcode/", "D:/testcode/"):
            bases = {"TOP": {"uri": root}, "SRC": {"uriBaseId": "TOP", "uri": child}}
            with self.subTest(child=child):
                with self.assertRaises(Refused) as raised:
                    reader.artifact_uri(reference, {"originalUriBaseIds": bases})
                self.assertEqual(raised.exception.code, Code.INVALID_URI)
        bases = {"TOP": {"uri": root}, "SRC": {"uriBaseId": "TOP", "uri": "testcode/"}}
        self.assertEqual(reader.artifact_uri(reference, {"originalUriBaseIds": bases}), root + "testcode/benchmark_test_00001.py")

    def test_only_top_level_artifacts_may_identify_benchmark_files(self):
        path = "/testcode/BenchmarkTest00001.java"
        run = {"artifacts": [{"location": {"uri": "dependency.zip"}}, {"location": {"uri": path}, "parentIndex": 0}]}
        self.assertEqual(reader.artifact_uri({"index": 0}, run), "dependency.zip")
        for location in ({"index": 1}, {"index": 1, "uri": path}):
            with self.assertRaisesRegex(Refused, "nested artifact"):
                reader.artifact_uri(location, run)
        with self.assertRaisesRegex(Refused, "nested artifact"):
            reader.artifact_uri({"uri": "file", "uriBaseId": "root"}, dict(run, originalUriBaseIds={"root": {"index": 1}}))

    def test_remote_roots_fold_only_the_host(self):
        for scheme in ("ssh", "https", "sftp", "http"):
            uri = f"{scheme}://User@HOST:42/Tree/F.py"
            run = {"artifacts": [{"location": {"uri": uri}}]}
            same = uri.replace("HOST", "host")
            self.assertEqual(reader.artifact_uri({"uri": same, "index": 0}, run), same)
            for different in (same.replace("User", "user"), same.replace("42", "43"), same.replace("Tree", "tree")):
                with self.assertRaisesRegex(Refused, "disagrees"):
                    reader.artifact_uri({"uri": different, "index": 0}, run)

    def test_directory_and_file_never_agree_in_an_artifact_or_thread_cache(self):
        def at(uri):
            return {"physicalLocation": {"artifactLocation": {"uri": uri}}}

        for suffix in ("/", "/.", "/%2E"):
            for left, right in (("a.c", "a.c" + suffix), ("a.c" + suffix, "a.c")):
                run = {"artifacts": [{"location": {"uri": left}}], "threadFlowLocations": [{"location": at(left)}]}
                with self.subTest(left=left, right=right), self.assertRaisesRegex(Refused, "artifacts"):
                    reader.artifact_uri({"index": 0, "uri": right}, run)
                step = {"location": at(right), "index": 0}
                with self.subTest(left=left, right=right), self.assertRaisesRegex(Refused, "threadFlowLocations"):
                    reader.thread_flows({"codeFlows": [{"threadFlows": [{"locations": [step]}]}]}, run)

    def test_extended_windows_paths_keep_drive_or_server(self):
        for device, normal in ((r"\\?\c:\path\case.c", "file:///C:/path/case.c"),
                               (r"\\?\UNC\Host\share\case.c", "file://host/share/case.c")):
            self.assertEqual(reader.uri_segments(device), reader.uri_segments(normal))
        with self.assertRaisesRegex(Refused, "device path"):
            reader.uri_segments(r"\\?\Volume{abc}\file.c")

    def test_bases_preserve_file_root_and_extended_drive(self):
        for root, expected in (("file://", "file:///src/a.c"), ("file:///", "file:///src/a.c"),
                               ("file://host/", "file://host/src/a.c"), (r"\\?\C:\src", "C:/src/src/a.c")):
            run = {"originalUriBaseIds": {"ROOT": {"uri": root}}}
            self.assertEqual(reader.artifact_uri({"uri": "src/a.c", "uriBaseId": "ROOT"}, run), expected)
            self.assertFalse(reader.unresolved_bases(dict(run, artifacts=[{"location": {"uriBaseId": "ROOT"}}])))

    def test_helper_requires_a_filename(self):
        for uri in ("", ".", "..", "#L20", "?line=3", "file:///", "lib/.", "lib/%2e%2e", "lib/", "C:/"):
            self.assertFalse(reader.has_file_path(uri), uri)
        self.assertTrue(reader.has_file_path("file:///lib/%23helper.c#L20"))


if __name__ == "__main__":
    unittest.main()

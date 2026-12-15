#!/usr/bin/env python3
"""Application answer keys, scan integrity, attribution and command-line behavior."""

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
    import score_apps as a
    from _apps_fixtures import DOOR, MART, PERFECT, PLANTED, S, SHOP, THREAD, TRACED, TWO_SERVICES, V, VAULT, corpus, graph, read, refusal, refuses, result, score, shop, vault


class RefusedInputs(unittest.TestCase):
    """Nothing is scored from an input the scorer could not read in full."""

    def setUp(self):
        self.flows, self.chains = graph(shop(), vault())

    def refused(self, flows, chains):
        return refusal(self, a.public_corpus_from_text, flows, chains, "flows.csv", "chains.csv")

    def test_a_flow_is_located_by_its_file_and_its_sink_statement(self):
        self.assertIn("flow Shop0001 has no line", self.refused(self.flows.replace("ledger/app.py,9,9", "ledger/app.py,0,0"), self.chains))
        self.assertIn("before it starts on line 9", self.refused(self.flows.replace("ledger/app.py,9,9", "ledger/app.py,9,8"), self.chains))

    def test_a_missing_sink_end_cannot_be_inferred_from_the_start(self):
        eleven = "\n".join(line.rsplit(",", 1)[0] for line in self.flows.splitlines())
        for text in (eleven, "\n".join(row for row in eleven.splitlines() if not row.startswith("#"))):
            with refuses(self, a.Code.INVALID_KEY_LAYOUT):
                a.public_corpus_from_text(text, self.chains)

    def test_a_cell_that_is_not_what_its_column_holds_is_named_by_its_row(self):
        for old, new, reason in (
            ("sqli,true,89,primary", "sqli,yes,89,primary", "flows.csv line 5: vulnerable is 'yes', not true or false"),
            ("sqli,true,89,primary", "sqli,true,SQL,primary", "flows.csv line 5: cwe is 'SQL', not a number"),
            ("sqli,true,89,primary", "sqli,true,89,main", "is of kind 'main'"),
            ("ledger/app.py,9,9", "ledger/app.py,9,9,extra", "has 12 columns and this one has 13"),
        ):
            self.assertIn(reason, self.refused(self.flows.replace(old, new, 1), self.chains))
        self.assertIn("chains.csv line 2: chain_completes is 'ture'", self.refused(self.flows, self.chains.replace(",89,true,78;89", ",89,ture,78;89")))
        self.assertIn("names Shop0001 more than once", self.refused(self.flows.replace("Shop0001_p00,", "Shop0001,"), self.chains))

    def test_a_key_that_was_cut_short_is_refused(self):
        cut = "\n".join(self.flows.splitlines()[:-1]) + "\n"
        self.assertIn("says it holds 6 test cases and holds 5", self.refused(cut, self.chains))

    def test_a_key_given_as_the_other_key_or_from_the_other_benchmark(self):
        self.assertIn("swap --flows and --chains", self.refused(self.chains, self.flows))
        standalone = "# test name,category,real vulnerability,CWE,mount form\nBenchmarkTest00001,sqli,true,89,fixed\n"
        self.assertIn("score it with score_standalone.py", self.refused(standalone, self.chains))
        unknown = self.flows.replace("line,line_end", "line,line_end,confidence", 1)
        self.assertIn("lists columns this scorer does not read", self.refused(unknown, self.chains))

    def test_two_keys_that_are_not_one_graphs(self):
        other_flows, other_chains = graph(shop(MART, "Mart0003"))
        self.assertIn("the flows key and the chains key belong to different graphs", self.refused(self.flows, other_chains))
        with_mart = graph(shop(), vault(), shop(MART, "Mart0003"))[1]
        self.assertIn("application applications/mart_0003 of chains.csv has no flow in flows.csv", self.refused(self.flows, with_mart))
        self.assertIn("another archetype", self.refused(self.flows.replace(",shop,ledger,", ",store,ledger,", 1), self.chains))
        self.assertIn("the front door of applications/shop_0001 is not the same", self.refused(self.flows.replace("entry_weakness,true,306", "entry_weakness,true,20"), self.chains))
        self.assertIn("the planted CWEs of applications/shop_0001", self.refused(self.flows, self.chains.replace("78;89", "78")))

    def test_an_application_described_two_ways_on_two_of_its_rows(self):
        three = (("gateway", "services/gateway/app.py"), ("ledger", "services/ledger/app.py"), ("store", "services/store/app.py"))
        flows, chains = graph(shop(services=three, edges=((0, 1), (1, 2))))
        self.assertEqual(len(a.public_corpus_from_text(flows, chains).apps[0].edges), 2)
        lines = chains.splitlines()
        lines[2] = lines[2].replace(",89,true,78;89", ",89,false,78;89")
        self.assertIn("is described differently here than on its first row", self.refused(flows, "\n".join(lines) + "\n"))

    def test_a_scan_of_another_tree_is_not_scored_as_a_tool_that_found_nothing(self):
        key = corpus(shop(), vault())
        other = read([result("testcode/BenchmarkTest00001.py", 3, 89), result("testcode/BenchmarkTest00002.py", 3, 89)])
        said = refusal(self, a.score_document, key, other)
        self.assertIn("2 finding(s), none in an application this answer key declares", said)
        self.assertIn("--accept-no-application-findings", said, "the refusal does not say how a scan of the right graph is scored")
        self.assertEqual(a.score_document(key, read([]))["triple"], [0.0, None, 0.0], "a scan that found nothing is scored")

    def test_a_scan_that_found_nothing_in_the_applications_is_scored_when_the_caller_accepts_it(self):
        key = corpus(shop(), vault())
        beside = read([result("README.md", 3, 798)])
        report = a.score_document(key, beside, accept_no_application_findings=True)
        self.assertEqual((report["triple"], report["layer1"]["accepted_no_application_findings"]), ([0.0, None, 0.0], True))
        self.assertIn("scored because --accept-no-application-findings says", a.render(report))
        inside = a.score_document(key, read([result(S + "ledger/app.py", 9, 89), result("README.md", 3, 798)]), accept_no_application_findings=True)
        self.assertEqual(inside["layer1"]["accepted_no_application_findings"], False, "a scan that reached an application is scored without the flag")

    def test_a_scan_of_several_trees_is_refused_and_one_tree_written_two_ways_is_not(self):
        key = corpus(shop(), vault())
        two = read([result("x/" + S + "ledger/app.py", 9, 89), result("y/" + S + "ledger/export.py", 3, 78)])
        self.assertIn("under more than one folder", refusal(self, a.score_document, key, two))
        one = read([result("/abs/x/" + S + "ledger/app.py", 9, 89), result(S + "ledger/export.py", 3, 78)])
        self.assertEqual(a.score_document(key, one)["layer1"]["tp"], 2)

    def test_one_tree_written_from_two_depths_is_one_tree(self):
        key = corpus(shop(), vault())
        one = read([result("/abs/graph/" + S + "ledger/app.py", 9, 89), result("graph/" + S + "ledger/export.py", 3, 78)])
        self.assertEqual(a.score_document(key, one)["layer1"]["tp"], 2, "graph/ and /abs/graph/ are one folder written two ways")
        two = read([result("/abs/graph/" + S + "ledger/app.py", 9, 89), result("other/" + S + "ledger/export.py", 3, 78)])
        self.assertIn("under more than one folder", refusal(self, a.score_document, key, two))

    def test_a_file_that_is_not_sarif_2_1_0(self):
        for text, reason in (("not json", "is not JSON"), ("{}", "holds no array of runs"), ('{"version": "1.0.0", "runs": []}', 'its SARIF version as "1.0.0"'),
                             ('{"version": "2.1.0", "runs": [{"results": [{"codeFlows": {}}]}]}', "runs[0].results[0].codeFlows is not an array")):
            self.assertIn(reason, refusal(self, a.sarif_from_text, text), text)


class ReleaseIntegrity(unittest.TestCase):
    def test_edgeless_keys_still_identify_services_by_directory(self):
        flows, chains = graph(shop(edges=(), completes=False))
        self.assertEqual(a.public_corpus_from_text(flows, chains).apps[0].edges, ())
        with refuses(self, a.Code.INVALID_OWNERSHIP):
            a.public_corpus_from_text(flows.replace(",ledger," + S, ",web," + S), chains)
        with refuses(self, a.Code.INVALID_OWNERSHIP):
            a.public_corpus_from_text(flows.replace(",gateway," + S + "gateway/app.py", ",web," + S + "gateway/app.py"),
                                      chains.replace(",gateway," + S, ",web," + S))
        flows, chains = graph(shop(edges=(), completes=False, door=None))
        with refuses(self, a.Code.INVALID_OWNERSHIP):
            a.public_corpus_from_text(flows, chains.replace(S + "gateway/app.py", ""))

    def test_completed_graph_requires_real_edges_and_distinct_nodes(self):
        flows, chains = graph(shop())
        no_edge = graph(shop(edges=(), completes=False))[1].splitlines()[1]
        for bad in (chains.replace(",shop,0,0,", ",shop,,0,"), graph(shop(edges=()))[1],
                    graph(shop(edges=((0, 1), (0, 1))))[1], graph(shop(edges=((1, 1),)))[1],
                    graph(shop(completes=False))[1] + no_edge + "\n"):
            with self.subTest(chains=bad), refuses(self, a.Code.INVALID_CHAIN):
                a.public_corpus_from_text(flows, bad)
        with refuses(self, a.Code.KEY_MISMATCH):
            a.public_corpus_from_text(flows, chains.replace(",89,true,78;", ",78,true,78;"))
        with self.assertRaisesRegex(a.Refused, "different benchmark releases"):
            a.public_corpus_from_text(flows, chains, "expectedresults-2026.12.07.csv", "expectedresults-chains-2026.12.01.csv")

    def test_key_shape_truth_doors_and_ties(self):
        flows, chains = graph(shop())
        duplicate = flows.splitlines()[-1].replace(":entry,", ":other,")
        for code, bad in (
            (a.Code.INVALID_KEY_LAYOUT, flows.replace("app.py,9,9", "app.py,9")),
            (a.Code.INVALID_KEY, flows.replace("app.py,9,9", "app.py,9,")),
            (a.Code.INVALID_KEY, flows.replace("sqli,true,89", "sqli,true,0")),
            (a.Code.INVALID_LABEL, flows.replace("UNSANITIZED", "TYPO")),
            (a.Code.INVALID_LABEL, flows.replace("benign,SANITIZED_EFFECTIVE", "benign,SANITIZED_BROKEN")),
            (a.Code.INVALID_LABEL, flows.replace("benign,SANITIZED_EFFECTIVE", "planted,SANITIZED_EFFECTIVE")),
            (a.Code.INVALID_LABEL, flows.replace("ENTRY_WEAKNESS", "ENTRY_CONTROLLED")),
            (a.Code.DUPLICATE_KEY, flows.replace("# 4 test cases", "# 5 test cases") + duplicate + "\n"),
            (a.Code.INVALID_OWNERSHIP, flows.replace("gateway/report.py,2,2", "ledger/./app.py,9,10")),
        ):
            with self.subTest(flows=bad), refuses(self, code):
                a.public_corpus_from_text(bad, chains)

    def test_planted_credit_follows_the_winning_statement(self):
        inner = ("inner", "sqli", 89, "benign", a.SANITIZED_EFFECTIVE, "ledger", "services/ledger/app.py", 9)
        outer = shop(extra=[inner])
        outer["flows"][0] = outer["flows"][0][:-1] + (8, 10)
        for _ in range(2):
            rep = score(corpus(outer), PERFECT)
            self.assertEqual((rep["layer1"]["fp"], rep["layer1"]["fn"], rep["layer3"]["planted_cwes_found"]), (1, 1, 1))
            outer["flows"].reverse()

    def test_mixed_class_finding_off_the_sink_claims_no_door(self):
        mixed = dict(DOOR, properties={"cwe": 89})
        rep = score(corpus(shop()), [TRACED, PLANTED, mixed])
        self.assertEqual(rep["triple"], [1, 1, 0.5])
        self.assertFalse(rep["applications"][0]["front_door_claimed"])
        self.assertEqual(sum(rep["layer1"]["unclaimed"].values()), 1)

    def test_only_the_helper_trace_reaches_the_graph_and_is_checked_for_mixing(self):
        helper = result("vendor/shared.py", 1, 89, flows=[THREAD])
        key = corpus(shop())
        rep = a.score_document(key, read([helper]))
        self.assertEqual((rep["layer1"]["tp"], rep["layer1"]["accepted_no_application_findings"]), (1, False))
        trace = [("x/" + S + "gateway/client.py", 3), ("y/" + S + "ledger/app.py", 9)]
        with self.assertRaisesRegex(a.Refused, "more than one folder"):
            a.score_document(key, read([result("vendor/shared.py", 1, 89, flows=[trace])]), True)

    def test_service_owns_its_siblings_but_cannot_claim_a_shared_directory(self):
        nested = (("gateway", "services/gateway/cmd/server/main.go"), ("ledger", "services/ledger/src/Controller.java"))
        key = corpus(shop(services=nested, door=None))
        thread = [(S + "gateway/internal/client.go", 1), (S + "ledger/lib/http.java", 2)]
        self.assertNotEqual(a.uri_segments(S + "gateway/../ledger/app.py"), a.uri_segments(S + "ledger/app.py"))
        rep = score(key, [result(S + "ledger/app.py", 9, 89, flows=[thread]), PLANTED])
        self.assertEqual(rep["triple"], [1, 1, 1])
        shared = corpus(shop(services=(("gateway", "src/gateway.py"), ("ledger", "src/ledger.py"))))
        self.assertEqual(a._service_match(a.uri_segments(SHOP + "/src/helper.py"), shared.apps[0]), (None, True))

    def test_edges_are_consecutive_hops_but_different_threads_can_witness_different_edges(self):
        three = TWO_SERVICES + (("store", "services/store/app.py"),)
        key = corpus(shop(services=three, edges=((0, 1), (1, 2))))
        first, middle = THREAD
        last = (S + "store/app.py", 3)
        for paths, count in (([[first, last, middle]], 0), ([[first, middle], [middle, last]], 2)):
            rep = score(key, [result(S + "ledger/app.py", 9, 89, flows=paths), PLANTED, DOOR])
            self.assertEqual(rep["applications"][0]["edges_followed"], count)
            self.assertEqual(rep["applications"][0]["chain_claimed"], count == 2)

    def test_offset_only_and_missing_line_are_distinct(self):
        file = S + "ledger/app.py"
        offset = result(file, cwe=89)
        offset["locations"][0]["physicalLocation"]["region"] = {"charOffset": 0}
        l1 = score(corpus(shop()), [offset, result(file), {}])["layer1"]
        self.assertEqual((l1["offset_only"], l1["missing_line"], l1["unlocated"], l1["tp"]), (1, 1, 1, 0))

    def test_a_base_the_run_does_not_resolve_is_read_and_a_refusal_names_its_result(self):
        based = json.loads(json.dumps(PERFECT))
        for res in based:
            steps = [step["location"] for flow in res.get("codeFlows", []) for thread in flow["threadFlows"] for step in thread["locations"]]
            for location in res["locations"] + steps:
                location["physicalLocation"]["artifactLocation"]["uriBaseId"] = "SRCROOT"
        self.assertEqual(score(corpus(shop()), based)["triple"], [1, 1, 1], "paths under a base the run leaves undefined are relative, as paths with no base are")
        with self.assertRaisesRegex(a.Refused, r"^runs\[0\]\.results\[1\]: contradictory ruleId and rule\.id$"):
            score(corpus(shop()), [PLANTED, dict(TRACED, rule={"id": "other"})])

    def test_disk_score_cached_steps_and_input_hashes(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder)
            files = {"flows": root / "f.csv", "chains": root / "c.csv"}
            for path, text in zip(files.values(), graph(shop())):
                path.write_text(text, encoding="utf-8-sig")
            key = a.load_public_corpus(*files.values())
            original = hashlib.sha256(files["flows"].read_bytes()).hexdigest()
            files["flows"].write_text("changed after loading", encoding="utf-8")
            doc = read([TRACED])
            run = doc["runs"][0]
            thread = run["results"][0]["codeFlows"][0]["threadFlows"][0]
            run["threadFlowLocations"] = thread["locations"]
            thread["locations"] = [{"index": 0}, {"index": 1}]
            (root / "a.sarif").write_text(json.dumps(doc), encoding="utf-8")
            (root / "b.sarif.json").write_text(json.dumps(read([DOOR, PLANTED])), encoding="utf-8")
            rep = a.report_for(key, root, files)
            self.assertEqual(rep["triple"], [1, 1, 1])
            self.assertEqual(rep["inputs"]["files"]["flows"]["sha256"], original)
            self.assertIn("sarif 2", rep["inputs"]["files"])

    def test_a_copy_under_a_folder_named_for_its_graph_is_scored_without_a_checksum_list(self):
        """With no SHASUMS256.txt a folder name alone deeper in a path does not place the
        path: /tmp/shop-graph/run1 holds a copy of the graph, not the graph's folder."""
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            keys = Path(folder) / "keys" / "applications" / "shop-graph"
            keys.mkdir(parents=True)
            files = (keys / "f.csv", keys / "c.csv")
            for path, text in zip(files, graph(shop())):
                path.write_text(text, encoding="utf-8")
            key = a.load_public_corpus(*files)
            for root in ("/tmp/shop-graph/run1/", "/tmp/other/run1/"):
                moved = [result(root + S + "ledger/app.py", 9, 89, flows=[[(root + path, line) for path, line in THREAD]]),
                         result(root + S + "ledger/export.py", 3, 78), result(root + S + "gateway/app.py", 4, 306)]
                with self.subTest(root=root):
                    self.assertEqual(a.score_document(key, read(moved))["triple"], [1, 1, 1])


class AttributionIntegrity(unittest.TestCase):
    def test_ambiguous_flow_path_is_not_a_shared_helper(self):
        key = corpus(shop(), vault())
        steps = [[(S + "ledger/export.py", 3)]]
        for path in (S + "ledger/app.py", V + "ledger/app.py", "ledger/app.py", "app.py"):
            rep = score(key, [TRACED, result(path, 30, 78, flows=steps)])
            self.assertEqual((rep["layer1"]["tp"], rep["layer3"]["planted_cwes_found"]), (1, 1), path)
        rep = score(key, [TRACED, result("vendor/helper.py", 30, 78, flows=steps)])
        self.assertEqual((rep["layer1"]["tp"], rep["layer3"]["planted_cwes_found"]), (2, 2))
        evidence, = rep["flows"][1]["evidence"]
        self.assertEqual((evidence["source"], evidence["through"]["step"], evidence["through"]["line"]), ("code_flow", 0, 3))

    def test_nested_service_boundaries_are_unique_across_the_graph(self):
        nested = (("gateway", "services/gateway/src/view/main.py"), ("ledger", "services/ledger/src/controllers/main.py"))
        ap = shop(services=nested, door=None)
        ap["flows"] = [("Order", "sqli", 89, "primary", a.UNSANITIZED, "ledger", nested[1][1], 9),
                       ("Safe", "xss", 79, "benign", a.SANITIZED_EFFECTIVE, "gateway", nested[0][1], 8)]
        trace = [("services/gateway/net/client.py", 5), ("services/ledger/lib/store.py", 14)]
        found = result(SHOP + "/" + nested[1][1], 9, 89, flows=[trace])
        one = score(corpus(ap), [found])
        self.assertEqual(one["triple"], [1, 1, 1])
        edge, = one["applications"][0]["witnessed_edges"]
        self.assertEqual((edge["from_node"], edge["to_node"], edge["result"], edge["from_step"]["step"], edge["to_step"]["step"]), (0, 1, 0, 0, 1))
        for apps in ((ap, vault()), (vault(), ap)):
            two = score(corpus(*apps), [found])
            self.assertEqual((two["layer3"]["chain_j"], two["triple"][2]), (0, 0))
            blocked = result(V + "ledger/app.py", 10, 89, flows=[[(VAULT + "/" + p, line) for p, line in trace]])
            self.assertEqual(score(corpus(*apps), [blocked])["layer3"]["chain_j"], -1)

    def test_truncated_chain_foreign_files_and_ownership_are_refused(self):
        three = TWO_SERVICES + (("store", "services/store/data.py"),)
        ap = shop(services=three, edges=((0, 1), (1, 2)))
        ap["flows"][0] = ("Order", "sqli", 89, "primary", a.UNSANITIZED, "store", three[2][1], 9)
        flows, chains = graph(ap)
        self.assertEqual(len(a.public_corpus_from_text(flows, chains).apps[0].edges), 2)
        for bad in ("\n".join(chains.splitlines()[:-1]), chains.replace("services/store/data.py", "services/ledger/app.py"),
                    chains.replace(",store,", ",ledger,")):
            with refuses(self, a.Code.INVALID_OWNERSHIP):
                a.public_corpus_from_text(flows, bad)
        with refuses(self, a.Code.INVALID_KEY):
            a.public_corpus_from_text(flows, "# " + "1" * 4500 + " test cases\n" + chains)
        for bad in (flows.replace(S + "store/", V + "store/"), flows.replace("/store/data.py", "/store/../ledger/data.py"),
                    flows.replace(",store,", ",gateway,")):
            with refuses(self, a.Code.INVALID_OWNERSHIP):
                a.public_corpus_from_text(bad, chains)
        with refuses(self, a.Code.INVALID_KEY):
            a.public_corpus_from_text(flows.replace(",sqli,", ",,"), chains)

    def test_no_false_overlap_warning_on_adjacent_lines_and_no_order_dependent_class_label(self):
        extra = ("second", "sqli", 78, "planted", a.UNSANITIZED, "ledger", "services/ledger/app.py", 10)
        ap = shop(extra=[extra])
        for _ in range(2):
            errors = io.StringIO()
            with contextlib.redirect_stderr(errors):
                key = a.public_corpus_from_text(*graph(ap))
            self.assertEqual(errors.getvalue(), "")
            classes = score(key, PERFECT)["classes"]
            self.assertEqual((classes["sqli [CWE-89]"]["tp"], classes["sqli [CWE-78]"]["fn"]), (1, 1))
            ap["flows"].reverse()

    def test_graph_identity_when_application_names_repeat(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder)
            paths = root / "flows.csv", root / "chains.csv"
            for p, data in zip(paths, graph(shop())):
                p.write_text(data, encoding="utf-8")
            actual = root / S / "ledger" / "app.py"
            actual.parent.mkdir(parents=True)
            actual.touch()
            key = a.load_public_corpus(*paths)
            self.assertEqual(a.score_document(key, read([result(S + "ledger/app.py", 9, 89)]))["layer1"]["tp"], 1)
            for accept in (False, True):
                with self.assertRaisesRegex(a.Refused, "absent from this graph"):
                    a.score_document(key, read([result(S + "ledger/Foreign.java", 9, 89)]), accept)
            with self.assertRaisesRegex(a.Refused, "cannot read"):
                a.report_for(key, [], {"missing": root})

    def test_a_file_in_the_tree_beside_the_keys_is_in_the_graph_whatever_the_published_list_holds(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            base = Path(folder) / "Benchmarks"
            ledger = base / "applications" / "example" / S / "ledger"
            ledger.mkdir(parents=True)
            paths = [base / "applications" / "example" / name for name in ("expectedresults-2026.12.01.csv", "expectedresults-chains-2026.12.01.csv")]
            for p, data in zip(paths, graph(shop())):
                p.write_text(data, encoding="utf-8")
            for name in ("app.py", "app.js"):
                (ledger / name).touch()
            (base / "SHASUMS256.txt").write_text("".join("%s  %s\n" % (hashlib.sha256(p.read_bytes()).hexdigest(), p.relative_to(base).as_posix()) for p in (*paths, ledger / "app.py")), encoding="utf-8")
            key = a.load_public_corpus(*paths)
            scan = Path(folder) / "scan.sarif"
            scan.write_text(json.dumps(read([result(S + "ledger/app.py", 9, 89), result(S + "ledger/app.js", 9, 89)])), encoding="utf-8")
            rep = a.report_for(key, scan, dict(zip(("flows", "chains"), paths)))
            self.assertEqual((rep["layer1"]["tp"], rep["layer1"]["unclaimed"]), (1, {"other source in an application": 1}), "a file a build left beside the sources is in this graph")
            self.assertEqual(rep["inputs"]["source_check"], "SHASUMS256.txt and on disk")
            with self.assertRaisesRegex(a.Refused, "absent from this graph: it is not in this release's file list or the tree beside the keys"):
                a.score_document(key, read([result(S + "ledger/Foreign.java", 9, 89)]))

    def test_an_https_fragment_does_not_move_a_hit_and_distinct_authorities_are_refused(self):
        key = corpus(shop())
        plain = result("https://one/graph/" + S + "ledger/app.py#L9", 9, 89)
        self.assertEqual(a.score_document(key, read([plain]))["layer1"]["tp"], 1)
        other = result("https://two/graph/" + S + "ledger/app.py", 9, 89)
        with self.assertRaisesRegex(a.Refused, "more than one folder"):
            a.score_document(key, read([plain, other]))

    def test_a_repeated_option_cannot_lose_a_failed_scan_or_replace_a_key(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            paths = [Path(folder) / name for name in ("flows.csv", "chains.csv", "first.sarif", "second.sarif", "bad.sarif")]
            failure = read([])
            failure["runs"][0]["invocations"] = [{"executionSuccessful": False}]
            for p, data in zip(paths, (*graph(shop(), vault()), json.dumps(read([TRACED, DOOR])), json.dumps(read([PLANTED])), json.dumps(failure))):
                p.write_text(data, encoding="utf-8")
            flows, chains, first, second, bad = map(str, paths)
            cli = CommandLine().run_main
            keys = ["--flows", flows, "--chains", chains]
            for repeat in ([], ["--tool-sarif"]):
                args = keys + ["--tool-sarif", first, *repeat, second]
                code, out, err = cli(*args)
                self.assertEqual((code, err), (0, ""))
                self.assertIn("TRIPLE (J1, A2, S3): 1.0000  1.0000  1.0000", out)
                report = json.loads(cli(*args, "--json")[1])
                self.assertEqual(report["triple"], [1, 1, 1])
                self.assertEqual(report["flows"][1]["evidence"][0]["file"], "sarif 2")
                self.assertEqual(report["applications"][0]["witnessed_edges"][0]["file"], "sarif 1")
                code, out, err = cli(*keys, "--tool-sarif", bad, *repeat, second)
                self.assertEqual((code, out), (2, ""))
                self.assertIn("executionSuccessful", err)
            for flag in ("--flows", "--chains"):
                self.assertEqual(cli(*keys, flag, flows, "--tool-sarif", first)[0], 2)


class ApplicationEvidence(unittest.TestCase):
    def setUp(self):
        self.key = corpus(shop(), vault())

    def test_a_flat_flow_list_without_applications_accepts_rebased_files(self):
        flow = a.Flow("only", 89, True, "lib/store.py", 2, 2)
        key = a.Corpus(flows=[flow])
        for path in ("lib/store.py", "file:///scan/lib/store.py"):
            report = a.score_document(key, read([result(path, 2, 89)]))
            self.assertEqual(report["triple"], [1, 1, None])

    def test_an_application_supplied_without_a_flat_flow_list_is_still_judged(self):
        observations = [TRACED, DOOR, result("common.py", 15, 476, flows=[[(S + "ledger/export.py", 3)]])]
        expected = score(self.key, observations)
        self.key.flows.clear()
        self.assertEqual(score(self.key, observations), expected)
        self.assertEqual(expected["triple"], [0.5, 1, 1])

    def test_only_a_service_or_an_ambiguous_step_interrupts_a_hop(self):
        for path, expected in ((V + "gateway/api.py", 0), (V + "ledger/app.py", 0), ("app.py", 0),
                               (VAULT + "/README.md", 1), ("external/http.py", 1)):
            path_steps = [THREAD[0], (path, 1), THREAD[1]]
            report = score(self.key, [result(S + "ledger/app.py", 9, 89, flows=[path_steps]), DOOR, PLANTED])
            self.assertEqual(report["triple"], [1, 1, expected], path)
            self.assertEqual(report["layer3"]["chain_j"], expected, path)
        blocked = [(V + "gateway/app.py", 1), THREAD[0], (V + "ledger/app.py", 4)]
        report = score(self.key, [result("helper.py", 1, 89, flows=[blocked])])
        self.assertEqual(report["layer3"]["blocked_chain_false_positives"], 0)

    def test_a_shared_service_folder_cannot_connect_its_two_mains(self):
        shared = (("gateway", "lib/request.py"), ("ledger", "lib/response.py"))
        key = corpus(shop(services=shared, door=None))
        for names, expected in ((("request", "response"), 1), (("request", "support", "response"), 0)):
            trace = [(SHOP + "/lib/" + name + ".py", 1) for name in names]
            observed = result(S + "ledger/app.py", 9, 89, flows=[trace])
            report = score(key, [observed, PLANTED])
            self.assertEqual(report["triple"], [1, 1, expected])
            self.assertEqual([row["uri"] for row in report["layer1"]["ambiguous_paths"]],
                             [SHOP + "/lib/support.py"] if "support" in names else [])

    def test_excluded_matches_preserve_provenance_without_diluting_a2(self):
        helper = result("helper.py", 1, flows=[THREAD + [(S + "ledger/export.py", 3)]])
        other = result(S + "ledger/app.py", 9, 476)
        report = score(self.key, [helper, other, TRACED, {}, result("unknown.py")])
        layer = report["layer1"]
        self.assertEqual((layer["judging"], layer["no_cwe"], layer["unlocated"]), (1, 3, 1))
        self.assertEqual(layer["unclaimed"]["outside every application"], 1)
        self.assertEqual(layer["unclaimed"]["unlocated"], 1)
        primary, planted = report["flows"][:2]
        self.assertEqual(primary["cwes"], [89])
        self.assertEqual(primary["not_judging"][0]["through"]["step"], 1)
        self.assertEqual(primary["not_judging"][1]["at"]["line"], 9)
        self.assertEqual(planted["not_judging"][0]["reason"], "names no CWE")
        self.assertEqual(planted["not_judging"][0]["through"]["step"], 2)
        self.assertEqual(report["triple"], [0.5, 1, 0.5])
        self.assertIn("No CWE recognized", a.render(score(self.key, [helper])))

    def test_each_false_positive_has_one_identification_tier(self):
        alarms = [result(S + "gateway/report.py", 2, tag) for tag in (89, 74, 79)]
        for i, tier in enumerate(("wrong", "parent", "exact"), 1):
            for ordered in (alarms[:i], alarms[:i][::-1]):
                report = score(self.key, ordered)
                counts = report["layer1"]["fp_naming"]
                self.assertEqual((counts[tier], sum(counts.values())), (1, 1))
                self.assertIsNone(report["layer2"]["accuracy"])

    def test_partial_path_and_nested_copy_never_select_a_different_owner(self):
        nested = VAULT + "/" + S + "ledger/app.py"
        self.key.inventory = {a.uri_segments(nested), a.uri_segments(V + "ledger/export.py"),
                              a.uri_segments(S + "ledger/export.py"), *(a.uri_segments(uri) for uri, _ in THREAD)}
        findings = [result(nested, 9, 89), result(nested.split("/", 1)[1], 9, 89),
                    result("export.py", 3, 78, flows=[THREAD])]
        report = a.score_document(self.key, read(findings))
        self.assertEqual(report["layer1"]["tp"], 0)
        self.assertEqual(report["layer1"]["unclaimed"]["ambiguous path"], 1)
        for prefix in (S, "shop_0001/services/", "services/"):
            with refuses(self, a.Code.INVALID_URI):
                a.score_document(corpus(shop()), read([result(prefix + "gateway/../ledger/app.py", 9, 89)]))

    def test_checked_keys_require_complete_cwe_tables(self):
        a.check_published_classes([89, 78], [306])
        with self.assertRaisesRegex(a.Refused, "front-door family"):
            a.check_published_classes([89], [12345])
        with self.assertRaisesRegex(a.Refused, "parent mapping"):
            a.check_published_classes([89, 12345])

    def test_wrong_graph_and_foreign_app_cannot_be_accepted_as_helpers(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as tmp:
            base = Path(tmp) / "Benchmarks"
            records = []
            for name in ("one", "two"):
                folder = base / "applications" / name
                folder.mkdir(parents=True)
                keys = [folder / filename for filename in ("flows.csv", "chains.csv")]
                for path, text in zip(keys, graph(shop())):
                    path.write_bytes(text.encode())
                    records.append(f"{hashlib.sha256(path.read_bytes()).hexdigest()}  {path.relative_to(base).as_posix()}")
                records.append(f"{'0' * 64}  applications/{name}/{S}ledger/app.py")
            (base / "SHASUMS256.txt").write_bytes("\n".join(records).encode())
            key = a.load_public_corpus(*keys)
            correct = result("file:///src/" + S + "ledger/app.py", 9, 89)
            self.assertEqual(a.score_document(key, read([correct]))["layer1"]["tp"], 1)
            for prefix in ("Benchmarks/applications/one/", "one/", "applications/one/",
                           "Benchmarks/applications/two/backup/"):
                wrong = prefix + S + "ledger/app.py"
                for item in (result(wrong, 9, 89), result("shared.py", 1, 89, flows=[[(wrong, 9)]])):
                    code = a.Code.UNLISTED_FILE if "backup" in prefix else a.Code.WRONG_BENCHMARK
                    with refuses(self, code):
                        a.score_document(key, read([item]), True)
            foreign = result("applications/elsewhere/services/x/source.java", 1, 89)
            with refuses(self, a.Code.UNLISTED_FILE):
                a.score_document(key, read([correct, foreign]), True)


class CommandLine(unittest.TestCase):
    def run_main(self, *argv):
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            try:
                code = a.main(list(argv))
            except SystemExit as stop:
                if "--help" not in argv:
                    raise
                code = int(stop.code or 0)
        return code, out.getvalue(), err.getvalue()

    def test_help_is_help(self):
        code, out, _err = self.run_main("--help")
        self.assertEqual(code, 0)
        self.assertIn("score_apps.py --flows FLOWS --chains CHAINS --tool-sarif SARIF", out)
        self.assertIn("score_apps.py --selftest", out)

    def test_a_wrong_command_line_exits_2_and_says_why(self):
        for argv, reason in ((("--flows", "f.csv", "--tool-sarif", "x.sarif"), "--flows and --chains go together"), (("--tool-sarif",), "expected at least one argument"),
                             (("--tool", "x.sarif"), "unrecognized arguments: --tool")):
            code, _out, err = self.run_main(*argv)
            self.assertEqual(code, 2, argv)
            self.assertIn(reason, err, argv)
            code, out, err = self.run_main("--json", *argv)
            self.assertEqual((code, out), (2, ""))
            self.assertEqual(json.loads(err)["refused"]["code"], "INVALID_ARGUMENTS")

    def test_a_file_that_cannot_be_read_exits_2_with_one_line(self):
        missing = os.path.join(HERE, "no-such-file")
        code, out, err = self.run_main("--flows", missing + ".csv", "--chains", missing + "-chains.csv", "--tool-sarif", missing + ".sarif")
        self.assertEqual((code, out), (2, ""))
        self.assertTrue(err.startswith("score_apps.py: error: cannot read "), err)
        self.assertEqual(err.count("\n"), 1)

    def test_the_built_in_check_passes(self):
        code, out, _err = self.run_main("--selftest")
        self.assertEqual((code, out.strip()), (0, "SELFTEST PASSED"))

    def test_selftest_cannot_replace_a_score(self):
        for extra in (("--json",), ("--accept-no-application-findings",), ("--selftest",), ("--help",),
                      ("--flows", "flows.csv", "--chains", "chains.csv", "--tool-sarif", "scan.sarif", "--json")):
            for args in (("--selftest", *extra), (*extra, "--selftest")):
                code, out, err = self.run_main(*args)
                self.assertEqual((code, out), (2, ""), args)
                self.assertIn("--selftest", err)
                if "--json" in args:
                    self.assertEqual(json.loads(err)["refused"]["code"], "INVALID_ARGUMENTS")


class ScoredFromTheCommandLine(unittest.TestCase):
    """A scan that scores exits 0, with the keys under the names a release gives them."""

    def setUp(self):
        folder = tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None)
        self.addCleanup(folder.cleanup)
        self.flows, self.chains, self.scan = (os.path.join(folder.name, name) for name in ("expectedresults-2026.12.01.csv", "expectedresults-chains-2026.12.01.csv", "scan.sarif"))
        for path, text in zip((self.flows, self.chains), graph(shop(), vault())):
            with open(path, "w", encoding="utf-8") as fh:
                fh.write(text)
        with open(self.scan, "w", encoding="utf-8") as fh:
            json.dump({"version": "2.1.0", "runs": [{"tool": {"driver": {"name": "probe"}}, "results": PERFECT}]}, fh)

    def test_a_report_names_the_release_its_keys_belong_to(self):
        code, out, err = CommandLine().run_main("--flows", self.flows, "--chains", self.chains, "--tool-sarif", self.scan)
        self.assertEqual((code, err), (0, ""))
        self.assertIn("benchmark release: 2026.12.01", out)
        self.assertIn("TRIPLE (J1, A2, S3): 1.0000  1.0000  1.0000", out)
        code, out, _err = CommandLine().run_main("--flows", self.flows, "--chains", self.chains, "--tool-sarif", self.scan, "--json")
        report = json.loads(out)
        self.assertEqual((code, report["triple"], report["inputs"]["benchmark_version"]), (0, [1.0, 1.0, 1.0], "2026.12.01"))
        self.assertIsNone(report["inputs"]["benchmark_id"])

    def test_json_refusals_distinguish_key_and_scan_problems(self):
        args = ["--flows", self.flows, "--chains", self.chains, "--tool-sarif", self.scan, "--json"]
        original = Path(self.flows).read_text(encoding="utf-8")
        for reason, flows, observations in (
            ("INVALID_LABEL", original.replace("UNSANITIZED", "UNKNOWN"), PERFECT),
            ("KEY_MISMATCH", original.replace(SHOP, MART), PERFECT),
            ("NO_APPLICATION_FINDINGS", original, [result("other.py", 1, 89)]),
            ("MIXED_ROOTS", original, [result(prefix + S + "ledger/app.py", 9, 89) for prefix in ("/a/", "/b/")]),
        ):
            with self.subTest(reason=reason):
                Path(self.flows).write_text(flows, encoding="utf-8")
                Path(self.scan).write_text(json.dumps(read(observations)), encoding="utf-8")
                code, out, err = CommandLine().run_main(*args)
                self.assertEqual((code, out), (2, ""))
                self.assertEqual(json.loads(err)["refused"]["code"], reason)


if __name__ == "__main__":
    unittest.main()

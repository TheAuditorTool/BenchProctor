#!/usr/bin/env python3
"""Application paths, service boundaries and source identity."""

from __future__ import annotations

import hashlib
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

with patch.object(sys, "path", [str(Path(__file__).resolve().parent), *sys.path]):
    from _scorer_paths import SCRIPTS

    sys.path.insert(0, str(SCRIPTS))
    import score_apps as a
    from _apps_fixtures import DOOR, PERFECT, PLANTED, S, THREAD, TRACED, V, VAULT, app, at, corpus, graph, read, refuses, result, shop, vault


class ApplicationPathChecks(unittest.TestCase):
    def test_opposite_labels_at_the_same_graph_relative_sink(self):
        app_id = "applications/observability_stack_0002"
        tail = "services/metrics-ingest/metric_ingest.py"
        path = app_id + "/" + tail
        django = "Benchmarks/applications/express-django/" + path
        flask = "Benchmarks/applications/express_ts-flask/" + path
        artifact = {"location": {"uri": django}, "hashes": {"sha-256": "1" * 64}}

        def make_graph(name, vulnerable, digest):
            truth = a.UNSANITIZED if vulnerable else a.SANITIZED_EFFECTIVE
            flow = ("Scenario0002", "xss", 79, "primary", truth, "metrics-ingest", tail, 12, 13)
            services = (("collector", "services/collector/main.js"), ("metrics-ingest", tail))
            key = corpus(app(app_id, [flow], services=services, door=None, completes=vulnerable))
            key.scope = a.ReleaseScope(("applications", name))
            key.inventory = {a.uri_segments(path): digest}
            return key

        safe = make_graph("express-django", False, "1" * 64)
        vulnerable = make_graph("express_ts-flask", True, "2" * 64)
        for short in (path, "metric_ingest.py"):
            doc = read([result(short, 12, 79)], artifacts=[artifact])
            checked = a.score_document(safe, doc)
            self.assertEqual(checked["inputs"]["benchmark_id"], "applications/express-django")
            self.assertEqual(checked["layer1"]["fp"], 1)
            self.assertEqual(checked["inputs"]["artifact_hashes_checked"], 1)
            with refuses(self, a.Code.WRONG_BENCHMARK):
                a.score_document(vulnerable, doc, True)
        for loc in (at(path, 12), {"physicalLocation": {"artifactLocation": {"index": 0}}}):
            doc = read([{"ruleId": "CWE-79", "locations": [loc]}], artifacts=[artifact])
            with refuses(self, a.Code.WRONG_BENCHMARK):
                a.score_document(vulnerable, doc)
        doc = read([result(flask, 12, 79)], artifacts=[artifact])
        self.assertEqual(a.score_document(vulnerable, doc)["layer1"]["tp"], 1)
        artifact["location"]["uri"] = django + ".bak"
        self.assertEqual(a.score_document(vulnerable, read([result(path, 12, 79)], artifacts=[artifact]))["layer1"]["tp"], 1)

    def test_inventory_only_service_helper_cannot_disappear_from_a_trace(self):
        key = corpus(shop(), vault())
        key.scope = a.ReleaseScope(("applications", "orders"))
        helper = V + "gateway/app_runtime.py"
        key.inventory = {a.uri_segments(flow.file) for flow in key.flows}
        key.inventory.update(a.uri_segments(path) for path in (helper, S + "gateway/app.py"))

        def with_step(path):
            trace = [THREAD[0], (path, 1), THREAD[1]]
            return read([result(S + "ledger/app.py", 9, 89, flows=[trace]), PLANTED, DOOR])

        self.assertEqual(a.score_document(key, with_step(helper))["triple"], [1, 1, 0])
        self.assertEqual(a.score_document(key, with_step("/vendor/app_runtime.py"))["triple"], [1, 1, 1])
        for prefix in ("", "/src/", "Benchmarks/applications/orders/"):
            for altered in (helper.replace("applications", "APPLICATIONS"), helper.replace("app_runtime", "APP_RUNTIME")):
                with self.subTest(path=prefix + altered), refuses(self, a.Code.UNLISTED_FILE):
                    a.score_document(key, with_step(prefix + altered), True)
        with refuses(self, a.Code.INVALID_URI):
            a.score_document(key, with_step("/src/" + helper.split("/", 1)[1]), True)

    def test_nested_release_marker_cannot_reassign_a_built_copy(self):
        key = corpus(shop(), vault())
        key.scope = a.ReleaseScope(("applications", "orders"))
        key.inventory = {a.uri_segments(flow.file) for flow in key.flows}
        path = "Benchmarks/applications/orders/" + S + "ledger/export.py"
        self.assertEqual(a.score_document(key, read([result(path, 3, 78)]))["layer1"]["tp"], 1)
        for owner in (VAULT, "/src/" + VAULT, "vault_0002", VAULT.upper(), "VAULT_0002"):
            copy = owner + "/build/" + path
            with self.subTest(path=copy), refuses(self, a.Code.UNLISTED_FILE):
                a.score_document(key, read([result(copy, 3, 78)]), True)

    def test_direct_flow_candidate_blocks_helper_fallback_even_if_ambiguous(self):
        key = corpus(shop(), vault())
        for path in (S + "ledger/app.py", V + "ledger/app.py", "ledger/app.py", "app.py", "external.py"):
            finding = result("vendor/helper.py", 30, 78, flows=[[(S + "ledger/export.py", 3)]])
            finding["locations"].append(at(path, 30))
            report = a.score_document(key, read([TRACED, DOOR, finding]))
            self.assertEqual(report["triple"], [1 if path == "external.py" else 0.5, 1, 1], path)

    def test_hash_suffix_ambiguity_is_independent_of_finding_locations(self):
        key = corpus(shop())
        key.inventory = {a.uri_segments(flow.file): "a" * 64 for flow in key.flows}
        key.inventory[a.uri_segments(S + "gateway/app.py")] = "b" * 64
        short = {"location": {"uri": "export.py"}, "hashes": {"sha-256": "c" * 64}}
        other = {"location": {"uri": S + "gateway/generated/export.py"}}
        items: list[dict]
        for items in ([], PERFECT, PERFECT + [result("export.py", 30)]):
            with self.subTest(count=len(items)), refuses(self, a.Code.SOURCE_HASH_MISMATCH):
                a.score_document(key, read(items, artifacts=[short]))
            report = a.score_document(key, read(items, artifacts=[short, other]))
            self.assertEqual(report["inputs"]["artifact_hashes_checked"], 0)
            self.assertEqual(report["triple"], [1, 1, 1] if items else [0, None, 0])
        key.source_root = Path("checkout")
        extra = key.source_root / S / "gateway/generated"
        with patch.object(a.os, "walk", return_value=[(extra, [], ["export.py"])]):
            report = a.score_document(key, read(PERFECT, artifacts=[short]))
        self.assertEqual(report["inputs"]["artifact_hashes_checked"], 0)
        self.assertEqual(report["inputs"]["disk_bindings"], {"export.py": None})

    def test_a_folded_path_cannot_hide_a_false_positive(self):
        key = corpus(shop())
        key.scope = a.ReleaseScope(("applications", "orders"))
        key.inventory = {a.uri_segments(flow.file) for flow in key.flows}
        key.inventory.add(a.uri_segments(S + "gateway/app.py"))
        path = S + "gateway/report.py"
        for prefix in ("Benchmarks/applications/orders/", "C:/checkout/Benchmarks/applications/orders/", "/src/", ""):
            canonical = result(prefix + path, 2, 79)
            self.assertEqual(a.score_document(key, read(PERFECT + [canonical]))["triple"], [0, 1, 0])
            for spelling in (path.upper(), path.replace("report.py", "REPORT.PY"), path.replace("shop", "SHOP")):
                uri = (prefix + spelling).replace("/", "\\") if prefix.startswith("C:") else prefix + spelling
                for finding in (result(uri, 2, 79), result("lib/file.py", 1, 79, flows=[[(uri, 2)]])):
                    with self.subTest(uri=uri), refuses(self, a.Code.UNLISTED_FILE):
                        a.score_document(key, read(PERFECT + [finding]), True)
        external = result("/vendor/lib/REPORT.PY", 2, 79)
        self.assertEqual(a.score_document(key, read(PERFECT + [external]))["triple"], [1, 1, 1])
        # A second, distinct file with a different case is not the declared sink.
        other = path.replace("report.py", "REPORT.PY")
        key.inventory.add(a.uri_segments(other))
        self.assertEqual(a.score_document(key, read(PERFECT + [result(other, 2, 79)]))["triple"], [1, 1, 1])

    def test_scan_inventory_can_disprove_a_short_path_without_judging_it(self):
        short = result("export.py", 3, 78)
        for key in (corpus(shop()), corpus(shop(), vault())):
            for prefix in (S, "shop_0001/services/", "services/", "gateway/../", ""):
                other = prefix + "gateway/generated/export.py"
                for items, metadata in (
                    ([TRACED, DOOR], {"artifacts": [{"location": {"uri": other}}]}),
                    ([dict(TRACED, relatedLocations=[at(other, 3)]), DOOR], {}),
                    ([TRACED, DOOR, result(other, 3, 78, suppressions=[{"status": "accepted"}])], {}),
                ):
                    for item in (short, result("external.py", 1, 78, flows=[[("export.py", 3)]])):
                        with self.subTest(other=other, applications=len(key.apps)):
                            report = a.score_document(key, read([*items, item], **metadata))
                            self.assertEqual(report["triple"], [1 if ".." in other else 0.5, 1, 1])
                            self.assertEqual(report["layer1"]["finding_locations"], 3)
                            if ".." not in other:
                                row, = report["layer1"]["ambiguous_paths"]
                                self.assertEqual((row["uri"], row["direct"], row["trace"]), ("export.py", int(item is short), int(item is not short)))
                                self.assertIn("scan", row["reason"])
                    self.assertEqual(a.score_document(key, read([*items, PLANTED], **metadata))["triple"], [1, 1, 1])
            for other in ("external/export.py", "applications/foreign/services/web/export.py", "services/ledger/export.py"):
                evidence = read([TRACED, DOOR, short], artifacts=[{"location": {"uri": other}}])
                self.assertEqual(a.score_document(key, evidence)["triple"], [1, 1, 1])

    def test_ambiguous_steps_explain_a_lost_hop_without_counting_sibling_locations_twice(self):
        key = corpus(shop(), vault())
        middle = "services/gateway/transport.py"
        item = result(S + "ledger/app.py", 9, 89, flows=[[THREAD[0], (middle, 2), THREAD[1]]])
        item["locations"].append(at("ledger/app.py", 9))
        report = a.score_document(key, read([item, PLANTED, DOOR]))
        self.assertEqual(report["triple"], [1, 1, 0])
        direct, step = report["layer1"]["ambiguous_paths"]
        self.assertEqual((direct["uri"], direct["direct"], direct["trace"]), ("ledger/app.py", 1, 0))
        self.assertIn("key", direct["reason"])
        self.assertEqual((step["uri"], step["direct"], step["trace"]), (middle, 0, 1))
        self.assertIn("service", step["reason"])
        self.assertIn(middle, a.render(report))
        self.assertIn("applications/<app>/", report["layer1"]["ambiguous_path_advice"])
        self.assertIn(report["layer1"]["ambiguous_path_advice"], a.render(report))
        clean = a.score_document(key, read(PERFECT))
        self.assertEqual(clean["layer1"]["ambiguous_paths"], [])
        self.assertNotIn("ambiguous_path_advice", clean["layer1"])

    def test_ambiguous_service_evidence_interrupts_short_helpers_in_any_order(self):
        key = corpus(shop(), vault())
        other = "services/gateway/generated/helper.py"
        short = result("helper.py", 1, 89, flows=[THREAD])
        for witness in (result(other, 2), result("external.py", 1, flows=[[(other, 2)]])):
            for pair in ([short, witness], [witness, short]):
                report = a.score_document(key, read([*pair, PLANTED, DOOR]))
                self.assertEqual(report["triple"], [0.5, 1, 1])
                self.assertEqual([row["uri"] for row in report["layer1"]["ambiguous_paths"]], ["helper.py", other])

    def test_ambiguous_only_scan_requests_the_full_path(self):
        key = corpus(shop(), vault())
        for finding in (result("ledger/app.py", 9, 89), result("external.py", 1, 89, flows=[[("ledger/app.py", 9)]])):
            scan = read([finding])
            with self.assertRaises(a.Refused) as raised:
                a.score_document(key, scan)
            self.assertEqual(raised.exception.code, a.Code.NO_APPLICATION_FINDINGS)
            self.assertIn("ledger/app.py", str(raised.exception))
            self.assertIn("applications/<app>/", str(raised.exception))
            accepted = a.score_document(key, scan, True)
            self.assertTrue(accepted["layer1"]["accepted_no_application_findings"])
            self.assertEqual(accepted["layer1"]["ambiguous_paths"][0]["uri"], "ledger/app.py")

    def test_a_related_region_is_not_a_sink_and_cannot_refuse_the_scan(self):
        key = corpus(shop())
        unrelated = at("other/external.py")
        unrelated["physicalLocation"]["region"] = {"startLine": "bad"}
        short = result("export.py", 3, 78)
        for related, expected in ((unrelated, 1), (at(S + "gateway/generated/export.py", -1), 0.5)):
            evidence = read([dict(TRACED, relatedLocations=[related]), DOOR, short])
            self.assertEqual(a.score_document(key, evidence)["triple"], [expected, 1, 1])
        with refuses(self, a.Code.INVALID_LOCATION):
            a.score_document(key, read([*PERFECT, result(S + "gateway/report.py", -1, 79)]))

    def test_case_variants_on_disk_must_have_their_own_spelling(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            key = corpus(shop())
            key.source_root = Path(folder)
            key.inventory = {a.uri_segments(flow.file) for flow in key.flows}
            key.inventory.add(a.uri_segments(S + "gateway/app.py"))
            safe = key.source_root / S / "gateway/report.py"
            safe.parent.mkdir(parents=True)
            safe.write_bytes(b"safe")
            upper = safe.with_name("REPORT.PY")
            scan = read(PERFECT + [result(S + "gateway/REPORT.PY", 2, 79)])
            with refuses(self, a.Code.UNLISTED_FILE):
                a.score_document(key, scan)
            if not upper.exists():
                upper.write_bytes(b"other")
                report = a.score_document(key, scan)
                self.assertEqual(report["triple"], [1, 1, 1])
                self.assertEqual(report["inputs"]["disk_files"][S + "gateway/REPORT.PY"], hashlib.sha256(b"other").hexdigest())

    def test_disk_bindings_and_key_aliases_are_replayable(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder) / "Benchmarks"
            suite = root / "applications" / "orders"
            (suite / "applications").mkdir(parents=True)
            files = (suite / "expectedresults-2026.12.15.csv", suite / "expectedresults-chains-2026.12.15.csv")
            records = []
            for path, text in zip(files, graph(shop(), vault())):
                path.write_bytes(text.encode())
                records.append(f"{hashlib.sha256(path.read_bytes()).hexdigest()}  {path.relative_to(root).as_posix()}")
            for source_name in (S + "ledger/app.py", S + "ledger/export.py", S + "gateway/app.py"):
                records.append(f"{'0' * 64}  applications/orders/{source_name}")
            (root / "SHASUMS256.txt").write_text("\n".join(records), encoding="utf-8")
            trace = [THREAD[0], ("traced.py", 3), THREAD[1]]
            scan = root / "scan.sarif"
            scan.write_text(json.dumps(read([result(S + "ledger/app.py", 9, 89, flows=[trace]), PLANTED, DOOR])), encoding="utf-8")

            def run(keys):
                return a.report_for(a.load_public_corpus(*keys), scan, dict(zip(("flows", "chains"), keys)))

            before = run(files)
            self.assertEqual(before["inputs"]["benchmark_id"], "applications/orders")
            self.assertIn("benchmark folder: applications/orders", a.render(before))
            foreign = V + "ledger/build/traced.py"
            (suite / foreign).parent.mkdir(parents=True)
            (suite / foreign).write_bytes(b"generated")
            after = run(files)
            self.assertEqual((before["triple"], after["triple"]), ([1, 1, 1], [1, 1, 0]))
            self.assertEqual(before["inputs"]["files"], after["inputs"]["files"])
            self.assertEqual(after["inputs"]["disk_bindings"], {"traced.py": foreign})
            self.assertEqual(after["inputs"]["disk_files"], {foreign: hashlib.sha256(b"generated").hexdigest()})
            self.assertFalse(before["inputs"]["disk_bindings"])
            one = root / "applications" / "orders" / S / "gateway/build/traced.py"
            one.parent.mkdir(parents=True)
            one.write_bytes(b"second")
            self.assertEqual(run(files)["inputs"]["disk_bindings"], {"traced.py": None})
            one.unlink()
            alias = root.parent / "alias"
            (alias / "applications").mkdir(parents=True)
            other = [alias / p.name.replace("2026.12.15", "2025.01.01") for p in files]
            try:
                for link, source in zip(other, files):
                    link.symlink_to(source)
            except (NotImplementedError, OSError):
                self.skipTest("file links unavailable")
            self.assertEqual(run(other), after)

    def test_matching_and_conflicting_source_hashes(self):
        key = corpus(shop())
        path = S + "gateway/report.py"
        digest = hashlib.sha256(b"safe").hexdigest()
        key.inventory = {a.uri_segments(flow.file): digest for flow in key.flows}
        key.inventory[a.uri_segments(S + "gateway/app.py")] = digest
        item = result(path, 2, 79)
        item["locations"][0]["physicalLocation"]["artifactLocation"] = {"index": 0}
        for uri in (path, "report.py", "file:///work/" + path):
            artifact = {"location": {"uri": uri}, "hashes": {"sha-256": digest.upper()}}
            report = a.score_document(key, read(PERFECT + [item], artifacts=[artifact]))
            self.assertEqual(report["triple"], [0, 1, 0])
            self.assertEqual(report["inputs"]["artifact_hashes_checked"], 1)
            artifact["hashes"]["sha-256"] = "0" * 64
            with refuses(self, a.Code.SOURCE_HASH_MISMATCH):
                a.score_document(key, read(PERFECT + [item], artifacts=[artifact]), True)

    def test_a_foreign_application_at_the_established_root_cannot_supply_a_helper(self):
        key = corpus(shop())
        for root in ("/src/", "../", "scan/"):
            trace = [(root + path, line) for path, line in THREAD]
            local = [result(root + S + "ledger/export.py", 3, 78), result(root + S + "gateway/app.py", 4, 306)]
            foreign = root + "applications/other/deps/helper.py"
            for item in (result(foreign, 1, 89, flows=[trace]),
                         result(root + S + "ledger/app.py", 9, 89, flows=[[trace[0], (foreign, 1), trace[1]]])):
                with self.assertRaisesRegex(a.Refused, "absent from this graph"):
                    a.score_document(key, read([item, *local]), True)
            for helper in (root + "lib/applications/other/deps/helper.py", "/vendor/applications/pkg/helper.py"):
                item = result(helper, 1, 89, flows=[trace])
                self.assertEqual(a.score_document(key, read([item, *local]))["triple"], [1, 1, 1])

    def test_an_empty_root_and_a_parent_root_are_distinct(self):
        key = corpus(shop())
        other = result("../" + S + "gateway/report.py", 2, 79)
        with refuses(self, a.Code.MIXED_ROOTS):
            a.score_document(key, read(PERFECT + [other]), True)

    def test_build_only_files_participate_in_short_path_ownership_and_ambiguity(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            key = corpus(shop(), vault())
            key.source_root = Path(folder)
            key.inventory = {a.uri_segments(flow.file) for flow in key.flows}
            key.inventory.add(a.uri_segments(S + "gateway/app.py"))
            first = key.source_root / (V + "ledger/build/traced.py")
            second = key.source_root / (S + "ledger/build/traced.py")
            first.parent.mkdir(parents=True)
            first.touch()
            for name in ("traced.py", "build/traced.py"):
                trace = [THREAD[0], (name, 3), THREAD[1]]
                scan = read([result(S + "ledger/app.py", 9, 89, flows=[trace]), PLANTED, DOOR])
                report = a.score_document(key, scan)
                self.assertEqual(report["triple"], [1, 1, 0], "the step belongs to the other application")
                self.assertNotIn("short_paths_ambiguous_on_disk", report["layer1"])
            key.inventory.add(("traced.py",))
            helper = read([result("traced.py", 1, 89, flows=[THREAD]), PLANTED, DOOR])
            report = a.score_document(key, helper)
            self.assertEqual(report["layer1"]["short_paths_ambiguous_on_disk"], ["traced.py"])
            self.assertEqual(report["triple"], [0.5, 1, 1])
            key.inventory.remove(("traced.py",))
            second.parent.mkdir(parents=True)
            second.touch()
            for name in ("traced.py", "build/traced.py"):
                trace = [THREAD[0], (name, 3), THREAD[1]]
                scan = read([result(S + "ledger/app.py", 9, 89, flows=[trace]), PLANTED, DOOR])
                helper = read([result(name, 1, 89, flows=[THREAD]), PLANTED, DOOR])
                for doc, expected in ((scan, [1, 1, 0]), (helper, [0.5, 1, 1])):
                    report = a.score_document(key, doc)
                    self.assertEqual(report["triple"], expected)
                    self.assertEqual(report["layer1"]["short_paths_ambiguous_on_disk"], [name])

    def test_scan_can_disprove_a_short_path_even_without_the_source_tree(self):
        key = corpus(shop())
        key.scope = a.ReleaseScope(("applications", "my-graph"))
        short = result("export.py", 3, 78)
        helper = result("helper.py", 1, 78, flows=[[("export.py", 3)]])
        full_paths = [prefix + S for prefix in ("", "../", "scan/", "/src/", "file:///src/", "Benchmarks/applications/my-graph/")]
        for base in (*full_paths, "shop_0001/services/", "services/", ""):
            other = base + "gateway/generated/export.py"
            root = base[:-len(S)] if base in full_paths else ""
            trace = [(root + path, line) for path, line in THREAD]
            primary = result(root + S + "ledger/app.py", 9, 89, flows=[trace])
            door = result(root + S + "gateway/app.py", 4, 306)
            for witness in (result(other, 1, 78), result(root + S + "gateway/app.py", 1, 78, flows=[[(other, 1)]])):
                for item in (short, helper):
                    for evidence in ([item, witness], [witness, item]):
                        report = a.score_document(key, read([primary, door, *evidence]))
                        self.assertEqual(report["triple"], [0.5, 1, 1], other)
                        self.assertNotIn("short_paths_ambiguous_on_disk", report["layer1"])
        for other in ("/vendor/generated/export.py", "lib/export.py", "/src/" + S + "ledger/export.py",
                      "shop_0001/services/ledger/export.py", "services/ledger/export.py", "ledger/export.py"):
            report = a.score_document(key, read([TRACED, DOOR, short, result(other, 30, 78)]))
            self.assertEqual(report["triple"], [1, 1, 1], other)

    def test_reported_helpers_alone_cannot_assign_a_short_step_to_a_service(self):
        key = corpus(shop())
        traced = result(S + "ledger/app.py", 9, 89, flows=[[("generated.py", 1), THREAD[1]]])
        for prefix in (S, "shop_0001/services/", "services/", ""):
            other = result(prefix + "gateway/generated.py", 1)
            report = a.score_document(key, read([other, traced, PLANTED, DOOR]))
            self.assertEqual(report["triple"], [1, 1, 0], prefix)

    def test_reported_file_below_a_directory_link_can_disprove_uniqueness_without_walking_links(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            key = corpus(shop())
            key.source_root = root = Path(folder)
            key.inventory = {a.uri_segments(flow.file) for flow in key.flows}
            key.inventory.add(a.uri_segments(S + "gateway/app.py"))
            generated = root / "build"
            generated.mkdir()
            (generated / "export.py").touch()
            link = root / S / "gateway" / "generated"
            link.parent.mkdir(parents=True)
            try:
                link.symlink_to(generated, target_is_directory=True)
            except (NotImplementedError, OSError) as exc:
                self.skipTest(f"directory links unavailable: {exc}")
            normal = [TRACED, DOOR, result("export.py", 3, 78)]
            self.assertEqual(a.score_document(key, read(normal))["triple"], [1, 1, 1])
            for base in (S, "shop_0001/services/", "services/", ""):
                other = base + "gateway/generated/export.py"
                report = a.score_document(key, read(normal + [result(other, 1, 78)]))
                self.assertEqual(report["triple"], [0.5, 1, 1], other)
                self.assertNotIn("short_paths_ambiguous_on_disk", report["layer1"])

    def test_unreadable_subtree_stops_short_paths_but_full_paths_need_no_walk(self):
        key = corpus(shop())
        key.source_root = Path("checkout")
        key.scope = a.ReleaseScope(("applications", "my-graph"))
        key.inventory = {a.uri_segments(flow.file) for flow in key.flows}
        key.inventory.add(a.uri_segments(S + "gateway/app.py"))

        def denied(root, onerror):
            onerror(PermissionError("access denied to build"))

        with patch.object(a.os, "walk", side_effect=denied) as walk:
            for prefix in ("", "/src/", "Benchmarks/applications/my-graph/"):
                report = a.score_document(key, read([result(prefix + S + "ledger/app.py", 9, 89), PLANTED, DOOR]))
                self.assertEqual(report["layer1"]["tp"], 2)
            walk.assert_not_called()
            for name in ("export.py", "build/unknown.py"):
                direct = result(name, 3, 78, flows=[THREAD])
                via = result(S + "ledger/app.py", 9, 89, flows=[[THREAD[0], (name, 1), THREAD[1]]])
                for finding in (direct, via):
                    with self.assertRaisesRegex(a.Refused, "access denied to build.*export full paths"):
                        a.score_document(key, read([finding, DOOR]), True)

    def test_only_release_components_of_the_scan_root_ignore_case(self):
        key = corpus(shop())
        key.scope = a.ReleaseScope(("applications", "my-graph"))
        key.inventory = {a.uri_segments(flow.file) for flow in key.flows}
        key.scope.files = key.inventory
        for folder in ("Benchmarks/applications/my-graph/", "applications/my-graph/", "my-graph/"):
            primary = result("/Checkout/" + folder + S + "ledger/app.py", 9, 89)
            second = "/Checkout/" + folder.upper() + S + "ledger/export.py"
            report = a.score_document(key, read([primary, result(second, 3, 78)]))
            self.assertEqual(report["layer1"]["tp"], 2)
            with self.assertRaisesRegex(a.Refused, "more than one folder"):
                a.score_document(key, read([primary, result(second.replace("Checkout", "checkout"), 3, 78)]))
            with self.assertRaisesRegex(a.Refused, "absent from this graph"):
                a.score_document(key, read([primary, result(second.replace("export.py", "EXPORT.py"), 3, 78)]))

    def test_directory_notation_cannot_name_a_sink_entry_or_trace_file(self):
        key = corpus(shop())
        for suffix in ("/", "/.", "/%2e", "/?query", "/#fragment"):
            sink = S + "ledger/app.py" + suffix
            entry = S + "gateway/app.py" + suffix
            for finding in (result(sink, 9, 89), result(entry, 1, 306),
                            result("helper.py", 2, 89, flows=[[(sink, 9)]]),
                            result(S + "ledger/app.py", 9, 89, flows=[[(entry, 2), THREAD[1]]]),
                            result(S + "ledger/app.py", 9, 89, flows=[[(S + "gateway" + suffix, 2), THREAD[1]]])):
                with self.assertRaisesRegex(a.Refused, "directory URI"):
                    a.score_document(key, read([finding, PLANTED, DOOR]), True)

    def test_a_build_can_make_a_short_finding_or_trace_path_ambiguous(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder)
            key = corpus(shop())
            key.source_root = root
            key.inventory = {a.uri_segments(flow.file) for flow in key.flows}
            key.inventory.add(a.uri_segments(S + "gateway/app.py"))
            declared = root / S / "ledger" / "export.py"
            declared.parent.mkdir(parents=True)
            declared.touch()
            relative = "shop_0001/services/ledger/export.py"
            short = result("export.py", 3, 78)
            helper = result("shared.py", 8, 78, flows=[[("export.py", 3)]])
            scans = [read([TRACED, item, DOOR]) for item in (short, helper)]
            for scan in scans:
                self.assertEqual(a.score_document(key, scan)["triple"], [1, 1, 1])
            extra = root / S / "gateway" / "export.py"
            extra.parent.mkdir(parents=True)
            extra.touch()
            for scan in scans:
                report = a.score_document(key, scan)
                self.assertEqual(report["triple"], [0.5, 1, 1])
                self.assertEqual(report["layer1"]["short_paths_ambiguous_on_disk"], ["export.py"])
                self.assertIn("Short paths ambiguous on disk: export.py", a.render(report))
                self.assertIn("disk", report["layer1"]["ambiguous_paths"][0]["reason"])
            self.assertEqual(a.score_document(key, read(PERFECT))["triple"], [1, 1, 1])
            key.inventory.add(a.uri_segments(S + "gateway/export.py"))
            for scan in scans:
                self.assertEqual(a.score_document(key, scan)["triple"], [0.5, 1, 1])
            nested = root / VAULT / relative
            nested.parent.mkdir(parents=True)
            nested.touch()
            scan = read([TRACED, result(relative, 3, 78), DOOR])
            self.assertEqual(a.score_document(key, scan)["triple"], [0.5, 1, 1])
            key.inventory.add(a.uri_segments(VAULT + "/" + relative))
            self.assertEqual(a.score_document(key, scan)["triple"], [0.5, 1, 1])

    def test_a_prefixed_path_missing_the_application_root_cannot_hide_a_false_positive_or_supply_a_helper(self):
        key = corpus(shop())
        key.scope = a.ReleaseScope(("applications", "my-graph"))
        for prefix in ("file:///src/", "Benchmarks/applications/my-graph/", "C:/scan/"):
            wrong = prefix + "SHOP_0001/SERVICES/GATEWAY/REPORT.PY"
            with self.subTest(prefix=prefix), refuses(self, a.Code.INVALID_URI):
                a.score_document(key, read(PERFECT + [result(wrong, 2, 79)]), True)
        alarm = result("file:///src/" + S + "gateway/report.py", 2, 79)
        self.assertEqual(a.score_document(key, read(PERFECT + [alarm]))["triple"], [0, 1, 0])
        for prefix in ("file:///src/", "C:/scan/", "/home/dev/applications/bench/run1/", "scan/", "../",
                       "Benchmarks/applications/my-graph/scan/", "my-graph/run1/"):
            base = prefix + "shop_0001/services/"
            missing = base + "ledger/app.py"
            for item in (
                result(base + "gateway/report.py", 2, 79),
                result(missing, 30, 89, flows=[THREAD]),
                result("shared.py", 2, 89, flows=[[(missing, 9)]]),
            ):
                with self.subTest(prefix=prefix, item=item), self.assertRaisesRegex(a.Refused, "must retain applications/"):
                    a.score_document(key, read(PERFECT + [item]), True)
            based = result("shop_0001/services/gateway/report.py", 2, 79)
            based["locations"][0]["physicalLocation"]["artifactLocation"]["uriBaseId"] = "SRC"
            with self.assertRaisesRegex(a.Refused, "must retain applications/"):
                a.score_document(key, read(PERFECT + [based], originalUriBaseIds={"SRC": {"uri": prefix}}))

    def test_shared_credit_requires_a_filename(self):
        key = corpus(shop())
        for path in ("", "#L20", "?line=20", ".", "lib/", "lib/..", "lib/%2E", "file:///", "https://example.org"):
            observed = result(path, 30, 89, flows=[THREAD])
            report = a.score_document(key, read([observed, PLANTED, DOOR]))
            self.assertEqual(report["triple"], [0.5, 1, 1], path)
            self.assertEqual(report["layer1"]["through_code_flows"], 0, path)
        for path in ("lib/file.py?line=20", "/external/db.py#L20", "https://example.org/file.py"):
            observed = result(path, 30, 89, flows=[THREAD])
            self.assertEqual(a.score_document(key, read([observed, PLANTED, DOOR]))["triple"], [1, 1, 1], path)

    def test_an_applications_directory_can_belong_to_a_package_or_a_checkout_parent(self):
        key = corpus(shop())
        key.scope = a.ReleaseScope(("applications", "my-graph"))
        for path in ("/src/main/java/pkg/applications/auth/Filter.java", "/site-packages/pkg/applications/http/client.py",
                     "Benchmarks/applications/my-graph/lib/pkg/applications/http/client.py"):
            finding = result(path, 4, 89, flows=[[THREAD[0], (path, 4), THREAD[1]]])
            self.assertEqual(a.score_document(key, read([finding, PLANTED, DOOR]))["triple"], [1, 1, 1])
        for parent in ("/home/dev/applications/bench/run1/", "applications/bench/run1/", "Benchmarks/applications/my-graph/"):
            moved = result(parent + S + "ledger/app.py", 9, 89, flows=[THREAD])
            self.assertEqual(a.score_document(key, read([moved, PLANTED, DOOR]))["triple"], [1, 1, 1])
        for path in ("applications/other/mod.py", "/src/applications/other/services/web/app.py"):
            with self.assertRaisesRegex(a.Refused, "absent from this graph"):
                a.score_document(key, read(PERFECT + [result(path, 2, 89)]))

    def test_a_result_shares_its_distinct_paths_and_direct_locations_take_precedence(self):
        item = result("shared.py", 1, 89, flows=[THREAD])
        item["locations"] = [at("shared.py", n + 1) for n in range(100)] + [at(S + "ledger/app.py", 20)]
        findings = a.tool_findings_from_sarif(read([item]))
        self.assertEqual(len(findings), 101)
        self.assertEqual(findings[0].siblings, ("shared.py", S + "ledger/app.py"))
        self.assertTrue(all(f.siblings is findings[0].siblings for f in findings))
        self.assertEqual(a.score(corpus(shop()), findings)["layer1"]["tp"], 0)

    def test_many_helper_locations_share_one_trace_but_keep_individual_evidence(self):
        key = corpus(shop())
        item = result("shared.py", 1, 89, flows=[THREAD])
        item["locations"] = [at("shared.py", n + 1) for n in range(100)]
        findings = a.tool_findings_from_sarif(read([item, PLANTED, DOOR]))
        tree = a.KeyTree(key, findings)
        with patch.object(tree, "service_step", wraps=tree.service_step) as step:
            report = a.score(key, findings, tree)
            self.assertEqual(step.call_count, len(THREAD))
        self.assertEqual(report["triple"], [1, 1, 1])
        self.assertEqual(report["layer1"]["duplicates"], 99)
        self.assertEqual(report["layer1"]["through_code_flows"], 100)
        evidence = report["flows"][0]["evidence"]
        self.assertEqual([(e["at"]["location"], e["through"]["step"]) for e in evidence],
                         [(i, 1) for i in range(100)])
        edge, = report["applications"][0]["witnessed_edges"]
        self.assertEqual((edge["at"]["location"], edge["from_step"]["step"], edge["to_step"]["step"]), (0, 0, 1))


if __name__ == "__main__":
    unittest.main()

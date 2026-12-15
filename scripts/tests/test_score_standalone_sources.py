#!/usr/bin/env python3
"""Published standalone source ownership, path resolution and checksums."""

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
    import score_standalone as s
    from shared.release import ReleaseScope
    from _standalone_fixtures import KEY, detect, hit, place, refusal, refused_with, sarif, shared_sink


class PublishedSources(unittest.TestCase):
    def test_case_00335_cannot_change_generation_through_an_unindexed_artifact(self):
        # This relative SQL case has opposite labels in the two Flask keys.
        source = "testcode/benchmark_test_00335.py"
        inventory = {tuple(source.split("/")): "1" * 64}
        scope = ReleaseScope(("standalone", "python", "flask"))
        scope.others.update({("standalone", "python", "flask-legacy"), ("flask-legacy",)})
        foreign = "Benchmarks/standalone/python/flask-legacy/" + source
        own = "Benchmarks/standalone/python/flask/" + source
        key = s.expected_from_text("BenchmarkTest00335,sqli,true,89")
        for hashes in ({}, {"sha-256": "2" * 64}):
            artifact = {"location": {"uri": foreign}, "hashes": hashes}
            for path in (source, "benchmark_test_00335.py", "/src/" + source):
                item = hit(path)
                doc = sarif([item], artifacts=[artifact])
                with self.subTest(path=path, hashes=hashes), refused_with(self, "WRONG_BENCHMARK"):
                    s.scan_detections(key, doc, inventory=inventory, scope=scope, accept_no_case_findings=True)
            good = sarif([hit(own)], artifacts=[artifact])
            self.assertEqual(s.scan_detections(key, good, inventory=inventory, scope=scope)[0], set(key))
            unrelated = sarif([hit(source)], artifacts=[{"location": {"uri": foreign + ".bak"}, "hashes": hashes}])
            self.assertEqual(s.scan_detections(key, unrelated, inventory=inventory, scope=scope)[0], set(key))

    def setUp(self):
        temp = tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None)
        self.addCleanup(temp.cleanup)
        root = Path(temp.name) / "Benchmarks"
        self.export = root.parent / "result.sarif"
        self.suite = "standalone/python/flask"
        self.case = "testcode/benchmark_test_00001.py"
        self.route = "src/routes/benchmark_test_00002/handler.py"
        records = []
        self.keys = []
        for suffix, truth in (("", "true"), ("-legacy", "false")):
            folder = root / (self.suite + suffix)
            folder.mkdir(parents=True)
            key = folder / "expectedresults-2026.12.01.csv"
            key.write_bytes(f"BenchmarkTest00001,sqli,{truth},89\nBenchmarkTest00002,sqli,{'false' if truth == 'true' else 'true'},89\n".encode())
            self.keys.append(key)
            for item, digest in ((key.name, hashlib.sha256(key.read_bytes()).hexdigest()), (self.case, "0" * 64), (self.route, "0" * 64)):
                records.append(f"{digest}  {self.suite}{suffix}/{item}")
        (root / "SHASUMS256.txt").write_bytes("\n".join(records).encode())

    def score(self, item, key=0, **options):
        self.export.write_bytes(json.dumps(sarif([item])).encode())
        return s.score_files(self.export, self.keys[key], **options)[0]

    def test_benchmark_id_distinguishes_keys_of_the_same_date(self):
        for index, suffix in enumerate(("", "-legacy")):
            report = self.score(hit(self.case), index)
            self.assertEqual(report["inputs"]["benchmark_id"], self.suite + suffix)
            self.assertIn("  benchmark folder: " + self.suite + suffix, s.report_header(report))

    def test_inventory_must_cover_safe_and_vulnerable_cases_even_on_empty_scans(self):
        sums = self.export.parent / "Benchmarks" / "SHASUMS256.txt"
        original = sums.read_text(encoding="utf-8").splitlines()
        for source, name in ((self.route, "BenchmarkTest00002"), (self.case, "BenchmarkTest00001")):
            records = [line for line in original if not line.endswith(f"  {self.suite}/{source}")]
            sums.write_text("\n".join(records), encoding="utf-8")
            for scans in ([], [hit(self.case)]):
                self.export.write_bytes(json.dumps(sarif(scans)).encode())
                with self.subTest(source=source, scans=scans):
                    with self.assertRaises(s.Refused) as raised:
                        s.score_files(self.export, self.keys[0], accept_no_case_findings=True)
                    self.assertEqual(raised.exception.code, "UNLISTED_FILE")
                    self.assertIn(name, str(raised.exception))
        # The other suite's inventory is complete even when this one is missing a case.
        self.assertEqual(self.score(hit(self.case), 1)["flat"]["fp"], 1)

    def test_a_category_filter_cannot_hide_a_missing_inventory_case(self):
        key = s.expected_from_text(KEY)
        scoped, _ = s.apply_scope(key, ["sqli"], [])
        paths = {("testcode", f"BenchmarkTest{n:05}.py"): "0" * 64 for n in range(1, 4)}
        with refused_with(self, "UNLISTED_FILE"):
            s.scan_detections(scoped, sarif([]), all_cases=key, inventory=paths)

    def test_checkout_roots_exclude_verified_suite_internal_directories(self):
        for base in ("", "Benchmarks/" + self.suite + "/", "/checkout/Benchmarks/" + self.suite + "/"):
            item = hit(base + self.case)
            item["locations"].append(place(base + self.route))
            report = self.score(item)
            self.assertEqual((report["flat"]["tp"], report["flat"]["fp"]), (1, 1))
        for left, right in (("/one/" + self.case, "/two/" + self.route),
                            (self.case.split("/")[-1], "x/../" + self.case)):
            with self.subTest(left=left, right=right), self.assertRaises(s.Refused) as error:
                self.score(hit(left, relatedLocations=[place(right)]))
            self.assertEqual(error.exception.code, "MIXED_ROOTS")

    def test_listed_helpers_participate_in_root_checks_before_credit(self):
        helper = "testcode/app_runtime.py"
        sums = self.export.parent / "Benchmarks" / "SHASUMS256.txt"
        sums.write_bytes(sums.read_bytes() + f"\n{'0' * 64}  {self.suite}/{helper}\n".encode())
        for base in ("", "Benchmarks/" + self.suite + "/"):
            here, away = "/one/" + base + self.case, "/two/" + base + helper
            for item in (shared_sink(uri=away, flows=[[(here, 3)]]),
                         shared_sink(uri=away, related=[(here, 3)]),
                         shared_sink(uri=here, flows=[[(away, 3)]]),
                         hit(here, relatedLocations=[place(away)])):
                with self.subTest(item=item), refused_with(self, "MIXED_ROOTS"):
                    self.score(item, accept_no_case_findings=True)
            for path in ("/one/" + base + helper, base + helper, "app_runtime.py", "/two/vendor/helper.py"):
                with self.subTest(path=path):
                    self.assertEqual(self.score(shared_sink(uri=path, flows=[[(here, 3)]]))["flat"]["tp"], 1)
        shaped = "file:///two/benchmark_test_00001/" + helper
        with refused_with(self, "MIXED_ROOTS"):
            self.score(shared_sink(uri=shaped, related=[("/one/" + self.case, 3)]))

    def test_a_dependency_filename_alone_cannot_establish_a_second_root(self):
        sums = self.export.parent / "Benchmarks" / "SHASUMS256.txt"
        rows = "".join(f"\n{'0' * 64}  {self.suite}/{name}" for name in ("package.json", "shared.rs"))
        sums.write_bytes(sums.read_bytes() + rows.encode())
        case = "/one/Benchmarks/" + self.suite + "/" + self.case
        for path in ("/one/node_modules/vendor/package.json", "/one/Benchmarks/" + self.suite + "/package.json"):
            self.assertEqual(self.score(hit(case, relatedLocations=[place(path)]))["flat"]["tp"], 1)
        for path in ("/two/Benchmarks/" + self.suite + "/package.json", "/two/shared.rs"):
            with self.subTest(path=path), refused_with(self, "MIXED_ROOTS"):
                self.score(hit(case, relatedLocations=[place(path)]))

    def test_build_copies_are_off_case_across_mounts_and_detached_keys(self):
        detached = self.export.parent / "key.csv"
        detached.write_bytes(self.keys[0].read_bytes())
        for key in (self.keys[0], detached):
            for directory in ("dist", ".next", "target/classes", "target/test-classes", "__pycache__",
                              "build", ".svelte-kit", ".output", "out", "_build", "obj", "dist/js",
                              "build/classes", "build/classes/java/main", "build/classes/kotlin/test",
                              "target/scala-2.13/classes", "target/scala-3.4.0/test-classes"):
                item = hit(self.case)
                item["locations"][0]["physicalLocation"]["artifactLocation"]["uriBaseId"] = "SRC"
                base = {"SRC": {"uri": f"file:///src/{directory}/"}}
                results = [hit(prefix + directory + "/" + self.case)
                           for prefix in ("", "/src/", "file:///src/", "C:/src/", "Benchmarks/" + self.suite + "/")] + [item]
                self.export.write_bytes(json.dumps(sarif(results, originalUriBaseIds=base)).encode())
                with self.subTest(key=key, directory=directory):
                    with refused_with(self, "NO_CASE_FINDINGS"):
                        s.score_files(self.export, key)
                    report = s.score_files(self.export, key, "filename", accept_no_case_findings=True)[0]
                    self.assertEqual(report["flat"]["tp"], 0)
                    self.assertEqual(sum(row["count"] for row in report["accounting"]["off_case"]), len(results))
                    source = hit(f"file:///build/{directory}/checkout/" + self.case)
                    self.export.write_bytes(json.dumps(sarif([source])).encode())
                    self.assertEqual(s.score_files(self.export, key)[0]["flat"]["tp"], 1)
        for path in ("target/classes/BenchmarkTest00001.class", "testcode/__pycache__/benchmark_test_00001.pyc",
                     ".next/server/app/benchmark_test_00001/route.js", "dist/benchmark_test_00001.js",
                     "build/classes/java/main/pkg/BenchmarkTest00001.class", "target/scala-2.13/classes/foo/BenchmarkTest00001.class",
                     "dist/js/app/benchmark_test_00001/route.js", ".svelte-kit/output/server/benchmark_test_00001/index.js"):
            with self.subTest(path=path):
                self.assertEqual(detect([hit(path)])[1], set())

    def test_longest_listed_source_path_wins_over_build_directory_names(self):
        sums = self.export.parent / "Benchmarks" / "SHASUMS256.txt"
        built = "dist/js/" + self.case
        sums.write_bytes(sums.read_bytes() + f"\n{'1' * 64}  {self.suite}/{built}\n".encode())
        for prefix in ("", "file:///src/", "Benchmarks/" + self.suite + "/"):
            with self.subTest(prefix=prefix):
                item = hit(prefix + built)
                item["locations"].append(place(prefix + self.case))
                self.assertEqual(self.score(item)["flat"]["tp"], 1)
        with refused_with(self, "UNLISTED_FILE"):
            self.score(hit(self.case.rsplit("/", 1)[-1]))

    def test_compiled_copies_are_off_case_and_never_replace_a_source(self):
        copies = [".next/server/app/api/benchmark_test_00001/route.js", ".output/public/benchmark_test_00001.js",
                  "build/classes/java/main/demo/BenchmarkTest00001.class", "target/scala-2.13/classes/demo/BenchmarkTest00001.class",
                  "dist/js/" + self.case, "out/" + self.case, "_build/" + self.case, "obj/" + self.case,
                  "dist/benchmark_test_00001.js", "dist/" + self.case,
                  "target/classes/BenchmarkTest00001.class",
                  "testcode/__pycache__/benchmark_test_00001.cpython-312.pyc"]
        for base in ("", "Benchmarks/" + self.suite + "/"):
            self.export.write_text(json.dumps(sarif([hit(base + self.route)] + [hit(base + path) for path in copies])), encoding="utf-8")
            for mode in ("cwe", "filename"):
                report = s.score_files(self.export, self.keys[0], mode)[0]
                self.assertEqual(report["flat"]["score"], -1)
                self.assertEqual(sum(row["count"] for row in report["accounting"]["off_case"]), len(copies))
        with self.assertRaises(s.Refused) as error:
            self.score(hit(self.case + ".bak"))
        self.assertEqual(error.exception.code, "UNLISTED_FILE")

    def test_checkout_ancestors_cannot_change_ownership(self):
        for folder in ("dist", ".next"):
            item = hit(self.case.split("/")[-1])
            item["locations"].append(place(f"file:///build/{folder}/checkout/{self.route}"))
            self.assertEqual(self.score(item)["flat"]["fp"], 1)
        checks = self.export.parent / "Benchmarks" / "SHASUMS256.txt"
        checks.write_bytes(checks.read_bytes() + f"\n{'0' * 64}  {self.suite}/testcode/app_runtime.py\n".encode())
        helper = "file:///work/benchmark_test_00001/testcode/app_runtime.py"
        with refused_with(self, "NO_CASE_FINDINGS"):
            self.score(hit(helper))
        item = shared_sink(uri=helper, flows=[[(self.route, 5)]])
        self.assertEqual(self.score(item)["flat"]["score"], -1)

    def test_source_hash_selects_the_same_case_with_opposite_labels(self):
        sums = self.export.parent / "Benchmarks" / "SHASUMS256.txt"
        records = sums.read_text(encoding="utf-8")
        for key in self.keys:
            path = key.parent / self.case
            path.parent.mkdir()
            path.write_bytes(key.parent.name.encode())
            digest = hashlib.sha256(path.read_bytes()).hexdigest()
            records = records.replace("0" * 64 + "  " + path.relative_to(sums.parent).as_posix(),
                                      digest + "  " + path.relative_to(sums.parent).as_posix())
        sums.write_bytes(records.encode())
        for spelling in (self.case, self.case.split("/")[-1], "/work/" + self.case):
            artifact = {"location": {"uri": spelling}, "hashes": {"sha-256": digest.upper()}}
            item = hit(self.case)
            item["locations"][0]["physicalLocation"]["artifactLocation"] = {"index": 0}
            self.export.write_text(json.dumps(sarif([item], artifacts=[artifact])), encoding="utf-8")
            report = s.score_files(self.export, self.keys[1])[0]
            self.assertEqual(report["flat"]["score"], -1)
            self.assertEqual(report["inputs"]["artifact_hashes_checked"], 1)
            for mode in ("filename", "cwe"):
                with self.assertRaises(s.Refused) as error:
                    s.score_files(self.export, self.keys[0], mode, accept_no_case_findings=True)
                self.assertEqual(error.exception.code, "SOURCE_HASH_MISMATCH")

    def test_key_alias_uses_target_date_and_digest(self):
        alias = self.export.parent / "expectedresults-2025.01.01.csv"
        try:
            alias.symlink_to(self.keys[0])
        except OSError as exc:
            self.skipTest(f"links unavailable: {exc}")
        original = self.score(hit(self.case))
        self.assertEqual(s.score_files(self.export, alias)[0]["inputs"], original["inputs"])

    def test_extra_key_directory_cannot_bypass_the_checksum_list(self):
        copy = self.keys[0].parent / "extra" / self.keys[0].name
        copy.parent.mkdir()
        copy.write_bytes(self.keys[0].read_bytes())
        with self.assertRaises(s.Refused) as error:
            s.score_files(self.export, copy)
        self.assertEqual(error.exception.code, "INVALID_KEY_LAYOUT")

    def test_valid_key_digest_does_not_identify_a_scan(self):
        for base in ("flask-legacy", "python/flask-legacy", self.suite + "-legacy",
                     "C:/checkout/Benchmarks/" + self.suite + "-legacy"):
            item = hit(base + "/" + self.case)
            self.assertEqual(self.score(item, 1)["flat"]["score"], -1)
            for mode in ("filename", "cwe"):
                with self.subTest(base=base, mode=mode), refused_with(self, "WRONG_BENCHMARK"):
                    self.score(item, match_mode=mode, accept_no_case_findings=True)
        for base in ("", "file:///work/", "Benchmarks/" + self.suite + "/"):
            self.assertEqual(self.score(hit(base + self.case))["flat"]["score"], 1)

    def test_all_aliases_are_checked_even_after_credit_is_decided(self):
        good, copy = place(self.case), place(self.case + ".bak")
        for locations in ([good, copy], [copy, good]):
            for item in (dict(hit(self.case), locations=locations),
                         dict(hit("helper.py"), relatedLocations=locations),
                         dict(hit("helper.py"), codeFlows=[{"threadFlows": [{"locations": [{"location": p} for p in locations]}]}])):
                with self.assertRaisesRegex(s.Refused, "absent from this suite"):
                    self.score(item)

    def test_a_checked_key_cannot_silently_introduce_an_unmapped_class(self):
        key = self.keys[0]
        old = hashlib.sha256(key.read_bytes()).hexdigest()
        key.write_bytes(key.read_bytes().replace(b",89", b",12345"))
        new = hashlib.sha256(key.read_bytes()).hexdigest()
        sums = self.export.parent / "Benchmarks/SHASUMS256.txt"
        sums.write_bytes(sums.read_bytes().replace(old.encode(), new.encode()))
        with self.assertRaisesRegex(s.Refused, "12345"):
            self.score(hit(self.case))

    def test_a_framework_dependency_alone_does_not_identify_a_different_suite(self):
        item = shared_sink(uri="vendor/flask-legacy/api.py", flows=[[(self.case, 5)]])
        self.assertEqual(self.score(item)["flat"]["tp"], 1)
        for prefix in ("standalone/python/unknown", self.suite + "/backup", "flask-legacy/backup"):
            with self.subTest(prefix=prefix), refused_with(self, "UNLISTED_FILE" if prefix == self.suite + "/backup" else "WRONG_BENCHMARK"):
                self.score(hit(prefix + "/" + self.case))

    def test_a_foreign_helper_cannot_lend_credit_to_a_short_case(self):
        for prefix in ("python/flask-legacy", "standalone/python/flask-legacy",
                       "file:///checkout/python/flask-legacy"):
            for evidence in ({"flows": [[(self.case, 5)]]}, {"related": [(self.case, 5)]}):
                item = shared_sink(uri=prefix + "/testcode/app_runtime.py", **evidence)
                with self.subTest(prefix=prefix, evidence=evidence), refused_with(self, "WRONG_BENCHMARK"):
                    self.score(item, accept_no_case_findings=True)
        item = shared_sink(uri="python/flask/testcode/app_runtime.py", flows=[[(self.case, 5)]])
        self.assertEqual(self.score(item)["flat"]["tp"], 1)

    def test_a_folder_above_a_copy_may_carry_a_suite_name(self):
        for base in ("/tmp/flask/run1/", "/work/flask-legacy/run1/", "file:///home/u/flask-legacy/copy/"):
            with self.subTest(base=base):
                self.assertEqual(self.score(hit(base + self.case))["flat"]["score"], 1)
        for base in ("/work/flask-legacy/", "flask-legacy/run1/"):
            with self.subTest(base=base), refused_with(self, "WRONG_BENCHMARK"):
                self.score(hit(base + self.case))

    def test_a_folder_named_benchmarks_outside_the_release_layout_is_no_release(self):
        """A key edited on purpose is scored from a folder outside the release, and a
        user's own folder named Benchmarks is outside it unless it keeps the key where a
        release does."""
        own = self.export.parent / "mine" / "Benchmarks" / "experiment1" / self.keys[0].name
        own.parent.mkdir(parents=True)
        own.write_bytes(self.keys[0].read_bytes())
        self.export.write_bytes(json.dumps(sarif([hit("file:///data/Benchmarks/" + self.suite + "/" + self.case)])).encode())
        self.assertEqual(s.score_files(self.export, own)[0]["flat"]["tp"], 1)

    def test_an_unpacked_archive_is_bound_to_its_checksum_list(self):
        archive = self.export.parent / "2026.12.01"
        (self.export.parent / "Benchmarks").rename(archive)
        key = archive / self.suite / self.keys[0].name
        self.export.write_bytes(json.dumps(sarif([hit(self.case)])).encode())
        self.assertEqual(s.score_files(self.export, key)[0]["flat"]["score"], 1)
        self.export.write_bytes(json.dumps(sarif([hit(self.case + ".bak")])).encode())
        with self.assertRaisesRegex(s.Refused, "absent from this suite"):
            s.score_files(self.export, key)
        key.write_bytes(key.read_bytes().replace(b"true", b"false"))
        with self.assertRaisesRegex(s.Refused, "SHASUMS256"):
            s.score_files(self.export, key)

    def test_route_ownership_includes_the_path_below_the_case(self):
        for relative in (self.route, self.route.split("/", 1)[1], self.route.split("/", 2)[2]):
            self.assertEqual(self.score(hit(relative))["flat"]["fp"], 1)
        with refused_with(self, "UNLISTED_FILE"):
            self.score(hit(self.route.replace("handler.py", "copy/handler.py")))

    def test_case_insensitivity_stops_at_the_identifier(self):
        for path in (self.case, self.route):
            upper = path.replace("benchmark_test_", "BENCHMARK_TEST_")
            for prefix in ("", self.suite + "/"):
                with self.subTest(path=path, prefix=prefix):
                    self.assertEqual(self.score(hit(prefix + upper))["accounting"]["on_case"], 1)
                    with self.assertRaisesRegex(s.Refused, "absent from this suite"):
                        self.score(hit(prefix + upper.replace(".py", ".PY")), match_mode="filename", accept_no_case_findings=True)
                    for invalid in (upper + "/", upper + "/%2e"):
                        with self.assertRaisesRegex(s.Refused, "directory"):
                            self.score(hit(prefix + invalid), match_mode="filename", accept_no_case_findings=True)

    def test_mixed_release_spelling_preserves_source_and_checkout_identity(self):
        for prefix in ("Benchmarks/" + self.suite, self.suite, "python/flask", "flask", "/work/flask"):
            alternate = "/work/FLASK" if prefix == "/work/flask" else prefix.upper()
            item = hit(prefix + "/" + self.case)
            item["locations"].append(place(alternate + "/" + self.case))
            with self.subTest(prefix=prefix):
                self.assertEqual(self.score(item)["flat"]["tp"], 1)
        for other, reason in (("/WORK/flask/" + self.case, "more than one folder"),
                              ("/work/flask/" + self.case.replace("testcode", "TESTCODE"), "absent from this suite")):
            item = hit("/work/flask/" + self.case, relatedLocations=[place(other)])
            with self.subTest(other=other), self.assertRaisesRegex(s.Refused, reason):
                self.score(item)


class ParentSegments(unittest.TestCase):
    """SARIF 3.10.2 keeps parent segments: a producer-side link can make b/.. another
    folder, so b/../a and a are two folders whichever spelling is the longer."""

    def test_a_parent_segment_in_either_of_two_folders_is_two_folders(self):
        expected = s.expected_from_text(KEY)
        for first, second in (("b/../a/testcode/benchmark_test_00001.py", "a/testcode/benchmark_test_00002.py"),
                              ("x/../testcode/benchmark_test_00001.py", "p/q/r/testcode/benchmark_test_00002.py")):
            with self.subTest(first=first):
                self.assertIn("more than one folder", refusal(self, s.scan_detections, expected, sarif([hit(first), hit(second)])))
        same = sarif([hit("/abs/a/testcode/benchmark_test_00001.py"), hit("a/testcode/benchmark_test_00002.py")])
        self.assertEqual(s.scan_detections(expected, same)[2]["on_case"], 2, "one folder written absolute and relative is one folder")


if __name__ == "__main__":
    unittest.main()

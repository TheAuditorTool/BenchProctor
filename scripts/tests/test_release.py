#!/usr/bin/env python3
"""Release boundaries and answer key identity."""

from __future__ import annotations

import hashlib
import io
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

with patch.object(sys, "path", [str(Path(__file__).resolve().parent), *sys.path]):
    from _scorer_paths import SCRIPTS

    sys.path.insert(0, str(SCRIPTS))
    import absolute_compile_commands as compile_db
    import flags_to_sarif as flags
    import score_apps
    import score_standalone
    from shared import SCORER_VERSION, release, reporting
    from shared.errors import REFUSED, Code, Refused, refusals_at


class RefusalContract(unittest.TestCase):
    def invoke(self, tool, *args):
        out, err = io.StringIO(), io.StringIO()
        with patch.object(sys, "stdout", out), patch.object(sys, "stderr", err):
            status = tool.main([*map(str, args), "--json"])
        return status, out.getvalue(), err.getvalue()

    def refused(self, tool, code, *args):
        status, out, err = self.invoke(tool, *args)
        self.assertEqual((status, out), (REFUSED, ""), err)
        doc = json.loads(err)
        message = doc["refused"]["message"]
        self.assertTrue(message)
        self.assertEqual(doc, {"refused": {"code": code, "message": message}})
        return message

    def test_context_keeps_the_code_and_rejects_unknown_identifiers(self):
        with self.assertRaises(Refused) as exc, refusals_at("file"), refusals_at("run"):
            raise Refused(Code.INVALID_TRACE, "out of order")
        self.assertEqual(exc.exception.code, "INVALID_TRACE")
        self.assertEqual(str(exc.exception), "file: run: out of order")
        with self.assertRaises(ValueError):
            Code("TYPO")

    def test_all_commands_refuse_usage_errors_as_json(self):
        for tool in (score_standalone, score_apps, flags, compile_db):
            with self.subTest(tool=tool.__name__):
                self.refused(tool, "INVALID_ARGUMENTS", "--unknown")

    def test_verdict_selftest_cannot_replace_a_conversion(self):
        self.assertIn("--selftest", self.refused(flags, "INVALID_ARGUMENTS", "--selftest"))
        for args in (["flags.csv"], ["--tool-name", "QA"], ["--selftest"], ["flags.csv", "--tool-name", "QA", "-o", "out.sarif"]):
            with self.subTest(args=args), patch.object(sys, "stdout", io.StringIO()) as out, patch.object(sys, "stderr", io.StringIO()) as err:
                self.assertEqual(flags.main([*args, "--selftest"]), REFUSED)
                self.assertEqual(out.getvalue(), "")
                self.assertIn("--selftest", err.getvalue())

    def test_input_errors_are_distinct_and_have_no_score(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            key = Path(folder) / "key.csv"
            scan = Path(folder) / "scan.sarif"
            self.refused(score_standalone, "KEY_UNREADABLE", scan, key)
            key.write_text("# 2 test cases\nBenchmarkTest00001,sqli,true,89\n", encoding="utf-8")
            self.refused(score_standalone, "KEY_TRUNCATED", scan, key)
            key.write_text("BenchmarkTest00001,sqli,true,89\n", encoding="utf-8")
            self.refused(score_standalone, "SCAN_UNREADABLE", scan, key)
            for data, code in (("{", "INVALID_JSON"), ("{}", "NOT_SARIF"),
                               ('{"version":"1","runs":[]}', "UNSUPPORTED_SARIF_VERSION"),
                               ('{"version":"2.1.0","runs":[{"results":[{}]}]}', "NO_CASE_FINDINGS")):
                scan.write_text(data, encoding="utf-8")
                self.refused(score_standalone, code, scan, key)
            bad = {"ruleId": "X", "locations": [{"physicalLocation": {"artifactLocation": {"index": 4}}}]}
            scan.write_text(json.dumps({"version": "2.1.0", "runs": [{"results": [bad]}]}), encoding="utf-8")
            self.assertIn("scan.sarif runs[0].results[0]", self.refused(score_standalone, "INVALID_ARTIFACT", scan, key))

    def test_helpers_refuse_before_writing(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder)
            verdicts = root / "flags.csv"
            verdicts.write_text("example.c,maybe\n", encoding="utf-8")
            self.refused(flags, "INVALID_VERDICT", verdicts, "--tool-name", "QA", "-o", root / "out.sarif")
            self.assertFalse((root / "out.sarif").exists())
            self.refused(compile_db, "NO_DATABASE", root)
            database = root / "compile_commands.json"
            database.write_bytes(b"[")
            self.refused(compile_db, "INVALID_DATABASE", root)
            self.assertEqual(database.read_bytes(), b"[")

    def test_verdict_inventory_and_real_output(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder)
            verdicts, inventory, output = root / "flags.csv", root / "files.txt", root / "out.sarif"
            args = (verdicts, "--tool-name", "QA", "--expected-paths", inventory)
            inventory.write_bytes(b" # source inventory\r\n\r\n./#a.c\r\nb.c\r\n")
            verdicts.write_bytes(b'path,flagged,cwe\n# note,"\n./#a.c,true,89\n# end"\nb.c,false,\n')
            status, out, err = self.invoke(flags, *args, "-o", output)
            self.assertEqual((status, out, err), (0, "", ""))
            run = json.loads(output.read_bytes())["runs"][0]
            self.assertEqual(run["properties"]["benchproctor_verdicts"], {
                "verdict_count": 2, "flagged_count": 1,
                "verdicts_sha256": release.sha256_of(verdicts),
                "expected_paths_sha256": release.sha256_of(inventory),
            })
            finding, = run["results"]
            self.assertEqual(finding["ruleId"], "CWE-89")
            self.assertEqual(finding["locations"][0]["physicalLocation"]["artifactLocation"]["uri"], "%23a.c")
            before = output.read_bytes()
            verdicts.write_bytes(b"./#a.c,false\n")
            self.assertIn("1 missing", self.refused(flags, "COVERAGE_MISMATCH", *args, "-o", output))
            self.assertEqual(output.read_bytes(), before)
            verdicts.write_bytes(b"./#a.c,false\nb.c,false\n")
            self.refused(flags, "OUTPUT_CONFLICT", *args, "-o", inventory)
            status, out, err = self.invoke(flags, *args)
            self.assertEqual((status, err), (0, ""))
            self.assertEqual(json.loads(out)["runs"][0]["results"], [])

    def test_comment_quotes_cannot_consume_the_next_verdict(self):
        for newline in ("\n", "\r\n", "\r"):
            text = newline.join(["path,flagged,cwe", '  # note,"', "a.c,true,89", '# end"', '"b,c.c",false,'])
            with self.subTest(newline=newline):
                self.assertEqual(flags.read_verdicts(text), [("a.c", True, 89), ("b,c.c", False, None)])
        with self.assertRaisesRegex(Refused, "row 3") as raised:
            flags.read_verdicts('# comment\n\n"one.c\nother.c",true,89\n')
        self.assertEqual(raised.exception.code, Code.INVALID_VERDICT)

    def test_single_cwe_with_a_space_is_normalized(self):
        self.assertEqual(flags.read_verdicts("a.c,true,CWE 089\n"), [("a.c", True, 89)])
        for bad in ("CWE 0", "CWE -89", "CWE 89x", "CWE 89 CWE 79"):
            with self.subTest(bad=bad):
                with self.assertRaises(Refused) as exc:
                    flags.read_verdicts("a.c,true," + bad)
                self.assertEqual(exc.exception.code, Code.INVALID_VERDICT)

    def test_detached_databases_cannot_merge_distinct_working_directories(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder)
            database = root / "compile_commands.json"
            text = json.dumps([{"file": "a.c", "directory": base, "command": "cc a.c"}
                               for base in ("/first", "/second")]).encode()
            database.write_bytes(text)
            self.assertIn("original directory", self.refused(compile_db, "INVALID_DATABASE", root))
            self.assertEqual(database.read_bytes(), text)

    def test_explicit_folder_beside_benchmarks_cannot_bypass_the_list(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            checkout = Path(folder) / "checkout"
            listed = checkout / "Benchmarks/standalone/c/suite/compile_commands.json"
            sibling = checkout / "build/compile_commands.json"
            data = b'[{"file":"a.c","directory":".","arguments":["cc","a.c"]}]'
            for path in (listed, sibling):
                path.parent.mkdir(parents=True)
                path.write_bytes(data)
            (checkout / "Benchmarks/SHASUMS256.txt").write_bytes(
                f"{release.sha256_of(listed)}  standalone/c/suite/compile_commands.json\n".encode())
            self.assertIn("outside the checkout", self.refused(compile_db, "NO_DATABASE", sibling.parent))
            self.assertEqual(sibling.read_bytes(), data)
            self.assertEqual(listed.read_bytes(), data)

    def test_published_database_rewrites_once_and_checks_the_original_bytes(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder) / "Benchmarks"
            name = "standalone/c/suite/compile_commands.json"
            database = root / name
            database.parent.mkdir(parents=True)
            (database.parent / "a.c").touch()
            database.write_bytes(b'[{"file":"a.c","directory":".","arguments":["cc","a.c"]}]\n')
            (root / "SHASUMS256.txt").write_bytes(f"{release.sha256_of(database)}  {name}\n".encode())
            for changed in (True, False):
                status, out, err = self.invoke(compile_db, root)
                self.assertEqual((status, err), (0, ""))
                self.assertEqual(json.loads(out)["databases"], [
                    {"path": str(database.resolve()), "entries": 1, "changed": changed},
                ])
                self.assertEqual(json.loads(database.read_bytes()), [
                    {"file": "a.c", "directory": str(database.parent.resolve()), "arguments": ["cc", "a.c"]},
                ])
            corrupt = database.read_bytes().replace(b'"cc"', b'"cc2"')
            database.write_bytes(corrupt)
            self.refused(compile_db, "CHECKSUM_MISMATCH", root)
            self.assertEqual(database.read_bytes(), corrupt)


class ReleaseIdentity(unittest.TestCase):
    def test_missing_or_unusable_checksum_list_cannot_downgrade_published_checks(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            base = Path(folder) / "Benchmarks"
            key = base / "standalone/c/standalone/key.csv"
            key.parent.mkdir(parents=True)
            key.touch()
            listing = base / "SHASUMS256.txt"
            for state in ("missing", "directory"):
                if state == "directory":
                    listing.mkdir()
                with self.subTest(state=state), self.assertRaises(Refused) as raised:
                    release.published_files({"key": key}, {})
                self.assertEqual(raised.exception.code, Code.CHECKSUM_UNREADABLE)

    def test_gcc_full_source_cannot_move_between_releases_with_the_same_case_name(self):
        name = "testcode/benchmark_test_00443.c"
        source = "int main(void) { return 0; }\n"
        digest = hashlib.sha256(source.encode()).hexdigest()
        key = score_standalone.expected_from_text("BenchmarkTest00443,double_free,true,415\n")
        ref = {"uri": "/mnt/src/" + name}
        artifact = {"location": ref, "contents": {"text": source}, "sourceLanguage": "c"}
        run = {"artifacts": [artifact], "results": [{"ruleId": "CWE-415", "locations": [
            {"physicalLocation": {"artifactLocation": {"index": 0}}}
        ]}]}

        def checked(expected):
            inventory = {tuple(name.split("/")): expected}
            return score_standalone.scan_detections(key, {"runs": [run]}, inventory=inventory)[-1]["artifact_hashes_checked"]

        for driver, language in (("GNU C17", "c"), ("GNU C++17", "c++")):
            run["tool"] = {"driver": {"name": driver}}
            artifact["sourceLanguage"] = language
            self.assertEqual(checked(digest), 1)
            with self.assertRaises(Refused) as error:
                checked("0" * 64)
            self.assertEqual(error.exception.code, Code.SOURCE_HASH_MISMATCH)
        artifact["hashes"] = {"sha-256": "0" * 64}
        with self.assertRaises(Refused) as conflict:
            checked("0" * 64)
        self.assertEqual(conflict.exception.code, Code.SOURCE_HASH_MISMATCH)
        del artifact["hashes"]
        artifact["encoding"] = "utf-16"
        self.assertEqual(checked("0" * 64), 0)
        artifact["encoding"] = None
        run["conversion"] = {"tool": {"driver": {"name": "adapter"}}}
        self.assertEqual(checked("0" * 64), 0)
        del run["conversion"]
        run["tool"] = {"driver": {"name": "other"}}
        self.assertEqual(checked("0" * 64), 0)

    def test_only_verified_directory_changes_can_explain_a_database_hash(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            base = Path(folder) / "Benchmarks"
            suite = base / "standalone/c/standalone"
            source = suite / "testcode/benchmark_test_00001.c"
            source.parent.mkdir(parents=True)
            source.write_bytes(b"int main(void) {}\n")
            key = suite / "key.csv"
            key.write_bytes(b"BenchmarkTest00001,sqli,true,89\n")
            db = suite / "compile_commands.json"
            db.write_bytes(b'[{"directory":".","file":"testcode/benchmark_test_00001.c","command":"cc -c testcode/benchmark_test_00001.c"}]\n')
            (base / "SHASUMS256.txt").write_bytes("".join(
                f"{release.sha256_of(p)}  {p.relative_to(base).as_posix()}\n" for p in (key, db, source)
            ).encode())
            scan = base.parent / "scan.sarif"
            loc = {"uri": "testcode/benchmark_test_00001.c"}
            result = {"ruleId": "CWE-89", "locations": [{"physicalLocation": {"artifactLocation": loc}}]}
            source_hash = release.sha256_of(source)

            def score(digest):
                artifacts = [{"location": loc, "hashes": {"sha-256": source_hash}},
                             {"location": {"uri": db.name}, "hashes": {"sha-256": digest}}]
                run = {"results": [result], "artifacts": artifacts}
                scan.write_bytes(json.dumps({"version": "2.1.0", "runs": [run]}).encode())
                return score_standalone.score_files(scan, key)[0]["inputs"]

            self.assertIsNone(score(release.sha256_of(db))["compile_database_sha256"])
            with patch.object(sys, "stdout", io.StringIO()):
                self.assertEqual(compile_db.main([str(base)]), 0)
            digest = release.sha256_of(db)
            info = score(digest)
            self.assertEqual((info["artifact_hashes_checked"], info["compile_database_sha256"]), (2, digest))
            source_hash = "0" * 64
            with self.assertRaises(Refused) as bad_source:
                score(digest)
            self.assertEqual(bad_source.exception.code, Code.SOURCE_HASH_MISMATCH)
            source_hash = release.sha256_of(source)
            db.write_bytes(db.read_bytes().replace(b"cc -c", b"cc -O2 -c"))
            for value in (digest, release.sha256_of(db)):
                with self.assertRaises(Refused) as tampered:
                    score(value)
                self.assertEqual(tampered.exception.code, Code.SOURCE_HASH_MISMATCH)

    def test_a_cached_foreign_module_cannot_be_reported_as_local(self):
        script = SCRIPTS / "score_apps.py"
        reporting._source_hashes.cache_clear()
        with patch.object(sys.modules["shared.cwe"], "__file__", str(script)):
            with self.assertRaises(Refused) as exc:
                reporting.report_identity(script, SCORER_VERSION)
        self.assertEqual(exc.exception.code, Code.SCORER_MISMATCH)

    def test_conversion_is_part_of_the_run_provenance(self):
        conversion = {"tool": {"driver": {"name": "exporter", "version": "1.1"}},
                      "invocation": {"executionSuccessful": True, "exitCode": 3, "arguments": ["sensitive"]}}
        doc = {"version": "2.1.0", "runs": [{"conversion": conversion, "results": []}]}
        report = reporting.input_metadata({}, score_apps.sarif_from_text(json.dumps(doc)), "key.csv")
        self.assertEqual(report["runs"][0]["conversion"], {
            "tool": "exporter", "version": "1.1", "execution_successful": True, "exit_code": 3,
        })

    def test_the_release_is_read_from_the_keys_file_name(self):
        self.assertEqual(release.benchmark_version("expectedresults-2026.12.01.csv"), "2026.12.01")
        self.assertIsNone(release.benchmark_version("key.csv"))
        self.assertEqual(release.benchmark_version("expectedresults-chains-2026.12.01.1.csv"), "2026.12.01.1")

    def test_a_different_published_suite_is_refused(self):
        scope = release.ReleaseScope(("standalone", "python", "flask"))
        path = ("Benchmarks", "standalone", "python", "django", "case.py")
        with self.assertRaisesRegex(Refused, "does not belong") as error:
            scope.relative(path, "/".join(path))
        self.assertEqual(error.exception.code, Code.WRONG_BENCHMARK)

    def test_file_resolution_retains_the_path_below_the_graph(self):
        scope = release.ReleaseScope(("applications", "graph"))
        parts = ("Benchmarks", "applications", "graph", "applications", "shop", "index.py")
        self.assertEqual(scope.relative(parts, "/".join(parts)), parts[3:])

    def test_root_comparison_only_folds_the_release_components(self):
        scope = release.ReleaseScope(("standalone", "c", "standalone"))
        scope.files = {("src", "test.c")}
        for prefix in ("BENCHMARKS/Standalone/C/STANDALONE", "C/Standalone", "STANDALONE"):
            folder = ("", "Checkout", *prefix.split("/"), "Src")
            expected = ("", "Checkout", *prefix.lower().split("/"), "Src")
            self.assertEqual(scope.canonical_root(folder, full_path=folder + ("test.c",)), expected)

    def test_alias_uses_the_resolved_entry_point_for_both_name_and_hash(self):
        script = SCRIPTS / "score_standalone.py"
        expected = reporting.report_identity(script, SCORER_VERSION)
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            for name in ("alias", "score_apps.py"):
                alias = Path(folder) / name
                try:
                    alias.symlink_to(script)
                except OSError:
                    self.skipTest("file links unavailable")
                with self.subTest(name=name):
                    self.assertEqual(reporting.report_identity(alias, SCORER_VERSION), expected)

    def test_closed_report_pipe_returns_failure(self):
        with patch.object(sys, "stdout", io.StringIO()), patch.object(sys, "stderr", io.StringIO()):
            self.assertEqual(reporting.run_main(Mock(side_effect=BrokenPipeError()), [], "tool"), 1)

    def test_identity_includes_shared_code(self):
        root = SCRIPTS
        for script in ("score_standalone.py", "score_apps.py"):
            identity = reporting.report_identity(root / script, SCORER_VERSION)
            self.assertEqual(identity["report_schema"], 3)
            files = {p.relative_to(root).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
                     for p in [root / script, *(root / "shared").glob("*.py")]}
            checksums = "".join(f"{files[name]}  {name}\n" for name in sorted(files))
            self.assertEqual(files, identity["scorer"]["files"])
            self.assertEqual(hashlib.sha256(checksums.encode()).hexdigest(), identity["scorer"]["sha256"])

    def test_checksum_identity_and_crlf_diagnostic(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder) / "Benchmarks"
            key = root / "standalone/python/flask/key.csv"
            key.parent.mkdir(parents=True)
            key.write_bytes(b"one\ntwo\n")
            sums = root / "SHASUMS256.txt"
            sums.write_bytes(f"{release.sha256_of(key)}  standalone/python/flask/key.csv\n".encode())
            records: dict[str, dict[str, str]] = {}
            release.read_text_file(key, records, "key")
            release.published_files({"key": key}, records)
            self.assertEqual(records["checksum list"]["sha256"], release.sha256_of(sums))
            key.write_bytes(b"one\r\ntwo\r\n")
            release.read_text_file(key, records, "key")
            with self.assertRaisesRegex(Refused, "CRLF") as error:
                release.published_files({"key": key}, records)
            self.assertEqual(error.exception.code, Code.CHECKSUM_MISMATCH)


class HelperPaths(unittest.TestCase):
    def test_local_verdict_paths_and_unc_roots(self):
        self.assertEqual(flags.read_verdicts("///a/b.c,true\n")[0][0], "/a/b.c")
        for root in ("C:", "//host", "//host/share", "//?/UNC/host/share"):
            with self.subTest(root=root):
                with self.assertRaisesRegex(Refused, "invalid source path") as error:
                    flags.read_verdicts(root + ",true\n")
                self.assertEqual(error.exception.code, Code.INVALID_PATH)
        for path in ("//host/share/f.c", "C:/f.c", "//localhost/f.c"):
            self.assertEqual(flags.read_verdicts(path + ",true\n")[0][0], path.replace("//localhost", ""))

    def test_an_applications_folder_does_not_publish_a_database(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            root = Path(folder)
            database = root / "compile_commands.json"
            database.write_bytes(b'[{"file":"f.c","directory":".","command":"cc f.c"}]')
            sums = root / "SHASUMS256.txt"
            for entry in ("applications/index.txt", "standalone/readme.txt"):
                sums.write_bytes((f"{'0' * 64}  {entry}\n{release.sha256_of(database)}  {database.name}\n").encode())
                self.assertEqual(list(compile_db._databases(root, allow_detached=False)), [])
                self.assertEqual(list(compile_db._databases(root, allow_detached=True)), [(database.resolve(), None)])

    def test_broken_junction_is_still_a_link(self):
        location = Mock()
        location.is_symlink.return_value = location.exists.return_value = False
        location.lstat.return_value.st_reparse_tag = 0xA0000003
        with patch.object(sys, "platform", "win32"), patch.object(compile_db.stat, "IO_REPARSE_TAG_MOUNT_POINT", 0xA0000003, create=True):
            self.assertTrue(compile_db._linked(location))

    def test_database_selection_stops_link_checks_at_the_release_root(self):
        with tempfile.TemporaryDirectory(dir=os.environ.get("TMPDIR") or None) as folder:
            mount = Path(folder).resolve()
            root = mount / "repo" / "Benchmarks"
            database = root / "standalone/c/suite/compile_commands.json"
            database.parent.mkdir(parents=True)
            database.write_bytes(b'[{"file":"f.c","directory":".","command":"cc f.c"}]')
            (root / "SHASUMS256.txt").write_bytes(
                f"{release.sha256_of(database)}  standalone/c/suite/compile_commands.json\n".encode())
            with patch.object(compile_db, "_linked", side_effect=lambda p: p == mount), patch.object(compile_db, "_replace") as write:
                with patch.object(sys, "stdout", io.StringIO()):
                    self.assertEqual(compile_db.main([str(root)]), 0)
                write.assert_called_once()
            with patch.object(compile_db, "_linked", side_effect=lambda p: p == root / "standalone"):
                with self.assertRaisesRegex(Refused, "linked") as error:
                    list(compile_db._databases(root, allow_detached=False))
                self.assertEqual(error.exception.code, Code.LINKED_PATH)


if __name__ == "__main__":
    unittest.main()

"""CLI regressions for standalone scorer JSON accounting."""

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


class JsonAccountingTests(unittest.TestCase):
    def run_score(self, locations):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            key = root / "expected.csv"
            key.write_text(
                "BenchmarkTest00001,sqli,true,89\n"
                "BenchmarkTest00002,sqli,false,89\n"
                "BenchmarkTest00003,weakhash,false,328\n",
                encoding="utf-8",
            )
            results = [
                {
                    "ruleId": f"CWE-{cwe}",
                    "message": {"text": "scorer regression"},
                    "locations": [{"physicalLocation": {"artifactLocation": {"uri": uri}}}],
                }
                for uri, cwe in locations
            ]
            sarif = root / "results.sarif"
            sarif.write_text(json.dumps({"version": "2.1.0", "runs": [
                {"tool": {"driver": {"name": "selftest"}}, "results": results},
            ]}), encoding="utf-8")
            return subprocess.run(
                [sys.executable, "-B", str(Path(__file__).with_name("score_sarif.py")),
                 str(sarif), str(key), "--categories", "sqli", "--json"],
                capture_output=True, text=True,
            )

    def test_json_preserves_unmatched_finding_counts(self):
        result = self.run_score([
            ("testcode/BenchmarkTest00001.rs", 89),
            ("testcode/BenchmarkTest00003.rs", 328),
            ("vendor/first.rs", 89),
            ("vendor/second.rs", 89),
            ("other.rs", 89),
        ])
        self.assertEqual(result.returncode, 0, result.stderr)
        report = json.loads(result.stdout)
        self.assertEqual(report["accounting"]["off_case"], {"testcode": 1, "vendor": 2, ".": 1})
        self.assertEqual(report["accounting"]["on_case"], 1)
        self.assertEqual(report["accounting"]["findings"], 5)
        self.assertEqual(report["flat"]["tp"], 1)
        self.assertEqual(report["flat"]["fp"], 0)

    def test_json_with_no_unmatched_findings(self):
        result = self.run_score([("testcode/BenchmarkTest00001.rs", 89)])
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(json.loads(result.stdout)["accounting"]["off_case"], {})

    def test_scan_with_only_unmatched_findings_is_rejected(self):
        result = self.run_score([("vendor/other.rs", 89)])
        self.assertEqual(result.returncode, 1)
        self.assertIn("none on a case", result.stderr)
        self.assertNotIn("Traceback", result.stderr)


if __name__ == "__main__":
    unittest.main()

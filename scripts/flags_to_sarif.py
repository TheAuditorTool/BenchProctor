#!/usr/bin/env python3
"""Turn a tool's per-file verdicts into a minimal SARIF 2.1.0 file that score_standalone.py
scores, for a tool that does not write SARIF (a reviewer, a model, an advisory tool).

Input: a CSV file, one row per file the tool judged:

    path,flagged,cwe
    testcode/BenchmarkTest00001.java,true,89
    testcode/BenchmarkTest00002.java,false,
    testcode/BenchmarkTest00003.java,yes,

``path`` is the file as the tool saw it, relative to the folder it scanned. ``flagged`` is
true, false, yes, no, 1 or 0. An optional ``cwe`` names one weakness, written
as 89, CWE-89 or CWE 89. The optional header is path,flagged[,cwe]. Both
input files skip blank lines and lines starting with ``#`` after whitespace.
Use ``./#name`` for a path starting with a literal hash. Each flagged row
becomes one result. Negative verdicts count toward coverage.
The run records the number of verdicts and flags, the SHA-256 of the CSV bytes
and the SHA-256 of the inventory bytes when --expected-paths is supplied.

score_standalone.py credits a finding when it lands on a case's file and names the case's CWE
family (its default) or, with ``--match-mode filename``, on the file alone. A row without
a CWE therefore scores only in filename mode.

Usage:
    python scripts/flags_to_sarif.py verdicts.csv --tool-name mytool --tool-version 1.4 -o out.sarif
    python scripts/flags_to_sarif.py verdicts.csv --tool-name mytool --expected-paths files.txt
    python scripts/flags_to_sarif.py --selftest

Exit status is 0 on success, 1 on a failed self-test or broken output pipe,
and 2 on refused input or command-line errors.

Keep the shared directory beside this script. Only the Python standard library is required.
"""

from __future__ import annotations

import csv
import io
import json
import os
import re
import stat
import sys
import tempfile
from pathlib import Path
from urllib.parse import quote

_SCRIPT_DIR = str(Path(__file__).resolve().parent)
if sys.path[:1] != [_SCRIPT_DIR]:
    sys.path.insert(0, _SCRIPT_DIR)

from shared.errors import FAILURE, OK, Code, Refused, refusals_at
from shared.release import read_text_file
from shared.reporting import CommandParser, StoreOnce, run_main

_TRUE = {"true", "yes", "1"}
_FALSE = {"false", "no", "0"}
_CWE = re.compile(r"(?:cwe[- ]?)?([0-9]{1,9})", re.I)


def _input_lines(text):
    # Skip comments before CSV parsing so an unmatched quote cannot absorb a verdict.
    with io.StringIO(text.lstrip("\ufeff"), newline=None) as stream:
        for number, line in enumerate(stream, 1):
            if line.strip() and not line.lstrip().startswith("#"):
                yield number, line


def _raw_path(value, number):
    path = value.strip().replace("\\", "/")
    if path.startswith("//?/"):
        if path[4:8].upper() == "UNC/":
            path = "//" + path[8:]
        elif re.match(r"^[A-Za-z]:/", path[4:]):
            path = path[4:]
        else:
            raise Refused(Code.INVALID_PATH, "row %d: unsupported Windows path %r" % (number, value))
    parts = [s for s in path.split("/") if s and s != "."]
    if not parts or ".." in parts or any(c in path for c in "\0\r\n") or path.endswith(("/", "/.")):
        raise Refused(Code.INVALID_PATH, "row %d: invalid source path %r" % (number, value))
    root = "//" if path.startswith("//") and not path.startswith("///") else "/" if path.startswith("/") else ""
    if root == "//":
        parts[0] = parts[0].lower()
        if parts[0] == "localhost":
            root, parts = "/", parts[1:]
            if not parts:
                raise Refused(Code.INVALID_PATH, "row %d: invalid source path %r" % (number, value))
        elif len(parts) < 3:
            raise Refused(Code.INVALID_PATH, "row %d: invalid source path %r" % (number, value))
    if root != "//" and re.fullmatch("[A-Za-z]:", parts[0]):
        if len(parts) < 2:
            raise Refused(Code.INVALID_PATH, "row %d: invalid source path %r" % (number, value))
        root = ""
        parts[0] = parts[0].upper()
    return root + "/".join(parts)


def read_verdicts(text):
    """[(path, flagged, cwe or None)] from the CSV text; raises Refused naming the row
    for a value it cannot read, so a malformed file is never scored as silence."""
    rows = []
    first = True
    seen = set()
    for number, line in _input_lines(text):
        try:
            row = next(csv.reader([line], strict=True))
        except csv.Error as exc:
            raise Refused(Code.INVALID_VERDICT, "row %d: invalid CSV: %s" % (number, exc)) from exc
        cells = [c.strip() for c in row]
        if first and [c.lower() for c in cells] in (["path", "flagged"], ["path", "flagged", "cwe"]):
            first = False
            continue
        first = False
        if len(cells) not in (2, 3) or not cells[0] or any(c in cells[0] for c in "\0\r\n"):
            raise Refused(Code.INVALID_VERDICT, "row %d: expected path,flagged[,cwe], got %r" % (number, row))
        flag = cells[1].lower()
        if flag not in _TRUE | _FALSE:
            raise Refused(Code.INVALID_VERDICT, "row %d: flagged must be true, false, yes, no, 1 or 0, got %r" % (number, cells[1]))
        cwe = None
        if len(cells) > 2 and cells[2]:
            m = _CWE.fullmatch(cells[2])
            if not m:
                raise Refused(Code.INVALID_VERDICT, "row %d: expected one CWE such as 89, CWE-89 or CWE 89, got %r" % (number, cells[2]))
            cwe = int(m.group(1))
            if cwe == 0:
                raise Refused(Code.INVALID_VERDICT, "row %d: CWE-0 names no weakness" % number)
        path = _raw_path(cells[0], number)
        if path in seen:
            raise Refused(Code.DUPLICATE_PATH, "row %d: duplicate verdict for %r" % (number, path))
        seen.add(path)
        rows.append((path, flag in _TRUE, cwe))
    if not rows:
        raise Refused(Code.INVALID_VERDICT, "no verdicts; include explicit false rows for files judged clean")
    return rows


def to_sarif(verdicts, tool_name, tool_version=None):
    """Emit one result per flagged file, with any declared CWE on its rule."""
    rules, results = {}, []
    for path, flagged, cwe in verdicts:
        if not flagged:
            continue
        rule_id = "CWE-%d" % cwe if cwe is not None else "flagged"
        if rule_id not in rules:
            rule = {"id": rule_id, "shortDescription": {"text": "File flagged by %s" % tool_name}}
            if cwe is not None:
                rule["properties"] = {"cwe": "CWE-%d" % cwe}
            rules[rule_id] = rule
        # An absolute Windows path is a file URI: C:/a.c alone would read as the scheme "c".
        if re.match(r"^[A-Za-z]:/", path):
            encoded = "file:///" + quote(path, safe="/:")
        elif path.startswith("//"):
            encoded = "file:" + quote(path, safe="/")
        else:
            encoded = quote(path, safe="/")
        results.append({
            "ruleId": rule_id,
            "level": "warning",
            "message": {"text": "Flagged by %s" % tool_name},
            "locations": [{"physicalLocation": {"artifactLocation": {"uri": encoded}}}],
        })
    driver = {"name": tool_name, "rules": list(rules.values())}
    if tool_version:
        driver["version"] = str(tool_version)
    return {
        "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
        "version": "2.1.0",
        "runs": [{"tool": {"driver": driver}, "columnKind": "unicodeCodePoints", "results": results}],
    }


def run_selftest():
    failures = []

    def check(ok, msg):
        if not ok:
            failures.append(msg)

    text = "path,flagged,cwe\n# a comment\ntestcode/BenchmarkTest00001.java,true,CWE-089\n\ntestcode\\BenchmarkTest00002.java,no,\ntestcode/BenchmarkTest00003.java,YES,\n"
    verdicts = read_verdicts(text)
    check(verdicts == [("testcode/BenchmarkTest00001.java", True, 89), ("testcode/BenchmarkTest00002.java", False, None), ("testcode/BenchmarkTest00003.java", True, None)], "verdicts read as %r" % verdicts)
    doc = json.loads(json.dumps(to_sarif(verdicts, "probe", "1.0")))
    results = doc["runs"][0]["results"]
    check(doc["version"] == "2.1.0" and doc["runs"][0]["tool"]["driver"]["version"] == "1.0", "the document's header is wrong")
    check([r["locations"][0]["physicalLocation"]["artifactLocation"]["uri"] for r in results] == ["testcode/BenchmarkTest00001.java", "testcode/BenchmarkTest00003.java"], "flagged files: %r" % results)
    check([r["ruleId"] for r in results] == ["CWE-89", "flagged"], "rule ids: %r" % [r["ruleId"] for r in results])
    check(read_verdicts("\ufeff# made by a reviewer\npath,flagged,cwe\na.java,true,89\n") == [("a.java", True, 89)], "a header after a comment or a byte-order mark was read as data")
    written = to_sarif([("C:/b/a.c", True, 89), ("//srv/share/a.c", True, 89), ("/b/a c.c", True, 89)], "probe")["runs"][0]["results"]
    uris = [r["locations"][0]["physicalLocation"]["artifactLocation"]["uri"] for r in written]
    check(uris == ["file:///C:/b/a.c", "file://srv/share/a.c", "/b/a%20c.c"], "absolute paths written as %r" % uris)
    for bad in ("a.java,maybe\n", "a.java,true,SQL\n", ",true\n", "a.java\n", "a.java,true,CWE-0\n",
                "", "path,flagged,cwe\n", "a,true,,89\n", 'a,true,"89\n', "a,true\na,false\n"):
        try:
            read_verdicts(bad)
            check(False, "a malformed row was accepted: %r" % bad)
        except Refused:
            pass
    if failures:
        print("SELFTEST FAILED")
        for f in failures:
            print("  -", f)
        return FAILURE
    print("SELFTEST PASSED")
    return OK


def _write_output(path, inputs, text):
    output = Path(path)
    if (output.is_symlink() or (output.exists() and not output.is_file()) or
            any(output.resolve() == Path(source).resolve() or
                (output.exists() and os.path.samefile(output, source)) for source in inputs)):
        raise Refused(Code.OUTPUT_CONFLICT, "output must be a separate file, distinct from every input")
    if output.exists():
        mode = stat.S_IMODE(output.stat().st_mode)
    else:
        umask = os.umask(0)
        os.umask(umask)
        mode = 0o666 & ~umask
    stream = tempfile.NamedTemporaryFile(dir=output.parent, delete=False, mode="w", encoding="utf-8", newline="\n")
    temporary = Path(stream.name)
    try:
        with stream:
            stream.write(text + "\n")
        temporary.chmod(mode)
        temporary.replace(output)
    finally:
        temporary.unlink(missing_ok=True)


def main(argv=None):
    return run_main(_main, argv, "flags_to_sarif.py")


def _main(argv):
    parser = CommandParser(
        prog="flags_to_sarif.py",
        allow_abbrev=False,
        description="Turn a tool's per-file verdicts into a minimal SARIF 2.1.0 file that score_standalone.py scores.",
        epilog="Exit status is 0 on success, 1 on a failed self-test or broken output pipe, and 2 on refused input or command-line errors.",
    )
    parser.add_argument("verdicts", nargs="?", metavar="verdicts.csv", help="one row per file the tool judged: path,flagged[,cwe]")
    parser.add_argument("--tool-name", action=StoreOnce, metavar="NAME", help="the tool's name, written into the SARIF")
    parser.add_argument("--tool-version", action=StoreOnce, metavar="VERSION", help="the tool's version, written into the SARIF")
    parser.add_argument("--expected-paths", action=StoreOnce, metavar="FILE", help="require one verdict per listed source path, one path per line. Both inputs skip # comments. Use ./#name for a literal leading #")
    parser.add_argument("-o", "--output", action=StoreOnce, metavar="out.sarif", help="where to write the SARIF (default: standard output)")
    parser.add_argument("--json", action="store_true", help="write structured refusals to stderr")
    parser.add_argument("--selftest", action="store_true", help="run the built-in checks and exit (use alone)")
    args = parser.parse_args(argv)

    if args.selftest:
        return run_selftest()
    if not args.verdicts or not args.tool_name:
        parser.error("a verdicts file and --tool-name are required")
    inputs = [args.verdicts]
    records: dict = {}
    text = read_text_file(args.verdicts, records, "verdicts", code=Code.VERDICTS_UNREADABLE)
    with refusals_at(args.verdicts):
        verdicts = read_verdicts(text)
    coverage = {
        "verdict_count": len(verdicts),
        "flagged_count": sum(flagged for _, flagged, _ in verdicts),
        "verdicts_sha256": records["verdicts"]["sha256"],
        "expected_paths_sha256": None,
    }
    if args.expected_paths is not None:
        inputs.append(args.expected_paths)
        inventory_text = read_text_file(args.expected_paths, records, "inventory", code=Code.INVENTORY_UNREADABLE)
        coverage["expected_paths_sha256"] = records["inventory"]["sha256"]
        with refusals_at(args.expected_paths):
            expected = set()
            for number, line in _input_lines(inventory_text):
                path = _raw_path(line, number)
                if path in expected:
                    raise Refused(Code.DUPLICATE_PATH, "row %d: duplicate source %r" % (number, path))
                expected.add(path)
            actual = {path for path, _, _ in verdicts}
            if actual != expected:
                missing, extra = sorted(expected - actual), sorted(actual - expected)
                raise Refused(Code.COVERAGE_MISMATCH, "coverage mismatch, %d missing %r, %d extra %r (up to five shown per group)" %
                                 (len(missing), missing[:5], len(extra), extra[:5]))
    document = to_sarif(verdicts, args.tool_name, args.tool_version)
    document["runs"][0]["properties"] = {"benchproctor_verdicts": coverage}
    text = json.dumps(document, indent=2)
    if args.output is not None:
        try:
            _write_output(args.output, inputs, text)
        except (OSError, ValueError, RuntimeError) as exc:
            raise Refused(Code.OUTPUT_UNWRITABLE, str(exc)) from exc
    else:
        print(text)
    return OK


if __name__ == "__main__":
    raise SystemExit(main())

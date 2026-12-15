"""Command-line options, scan provenance and report serialization."""

from __future__ import annotations

import argparse
import contextlib
import hashlib
import io
import json
import os
import re
import sys
from datetime import datetime, timezone
from functools import lru_cache
from pathlib import Path
from typing import NoReturn

from .errors import FAILURE, REFUSED, Code, Refused
from .release import benchmark_version, sha256_of
from .sarif_reader import ValidatedScan, notification_errors, run_source, unresolved_bases, validated_runs


@lru_cache(maxsize=2)
def _source_hashes(script):
    root = script.parent
    sources = [script.name]
    for name in ("__init__", "cwe", "errors", "release", "reporting", "sarif_reader"):
        relative = f"shared/{name}.py"
        module = "shared" if name == "__init__" else f"shared.{name}"
        origin = getattr(sys.modules.get(module), "__file__", None)
        if not origin or Path(origin).resolve() != root / relative:
            raise Refused(Code.SCORER_MISMATCH, f"{module} was not loaded from {root / relative}. Run the complete package with python -I")
        sources.append(relative)
    return tuple((path, sha256_of(root / path)) for path in sorted(sources))


def report_identity(script, version):
    """Bind each report to the entry point and the shared implementation it uses."""
    script = Path(script).resolve()
    files = dict(_source_hashes(script))
    checksums = "".join(f"{digest}  {name}\n" for name, digest in files.items())
    return {
        "report_schema": 3,
        "scorer": {
            "name": script.name,
            "version": version,
            "sha256": hashlib.sha256(checksums.encode("utf-8")).hexdigest(),
            "files": files,
        },
    }


class CommandParser(argparse.ArgumentParser):
    def error(self, message: str) -> NoReturn:
        raise Refused(Code.INVALID_ARGUMENTS, message)


class StoreOnce(argparse.Action):
    def __call__(self, parser, namespace, values, option_string=None):
        if getattr(namespace, self.dest) is not None:
            parser.error("%s may only be supplied once" % option_string)
        setattr(namespace, self.dest, values)


def json_report(report, **options):
    try:
        return json.dumps(report, indent=2, allow_nan=False, **options)
    except (RecursionError, ValueError) as exc:
        raise Refused(Code.REPORT_ENCODING, "cannot encode the report as JSON: %s" % exc) from exc


def run_main(main, argv, prog):
    """Reserve stdout for successful results and stderr for diagnostics."""
    args = list(sys.argv[1:] if argv is None else argv)
    options = args[:args.index("--")] if "--" in args else args
    as_json = "--json" in options
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(errors="backslashreplace")
    try:
        if "--selftest" in options and len(args) != 1:
            raise Refused(Code.INVALID_ARGUMENTS, "--selftest must be used alone")
        # A warning printed before a later refusal must not corrupt the JSON error.
        warnings = io.StringIO() if as_json else None
        with contextlib.redirect_stderr(warnings) if warnings is not None else contextlib.nullcontext():
            status = main(args)
        if warnings is not None:
            sys.stderr.write(warnings.getvalue())
        sys.stdout.flush()
    except (Refused, RecursionError) as exc:
        reason = exc if isinstance(exc, Refused) else Refused(Code.NESTING_LIMIT, "input nesting limit exceeded")
        if as_json:
            print(json.dumps({"refused": {"code": reason.code.value, "message": reason.message}}), file=sys.stderr)
        else:
            print(f"{prog}: error: {reason}", file=sys.stderr)
        return REFUSED
    except BrokenPipeError:
        # Prevent a second BrokenPipeError when Python flushes stdout at shutdown.
        try:
            with open(os.devnull, "w") as sink:
                os.dup2(sink.fileno(), sys.stdout.fileno())
        except (OSError, ValueError):
            pass
        status = FAILURE
    return status


def file_lines(records, limit=8):
    """The text report's lines naming the files it scored. Past ``limit`` the rest
    are counted: the JSON report names every one with its SHA-256."""
    lines = ["  %s: %s sha256 %s" % (label, item["name"], item["sha256"]) for label, item in records.items()]
    if len(lines) > limit:
        lines[limit - 1 :] = ["  ... and %d more files, each named with its SHA-256 in the --json report" % (len(lines) - limit + 1)]
    return lines


_RFC3339 = re.compile(r"(\d{4})-(\d{2})-(\d{2})[Tt ](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?([Zz]|[+-]\d{2}:\d{2})?")


def _utc_seconds(stamp):
    """Parse fractional SARIF timestamps, treating an omitted zone as UTC."""
    m = _RFC3339.fullmatch(stamp) if isinstance(stamp, str) else None
    if not m:
        return None
    year, month, day, hour, minute, second = (int(g) for g in m.groups()[:6])
    fraction, zone = m.group(7), m.group(8)
    offset = 0
    if zone and zone not in ("Z", "z"):
        sign = -1 if zone[0] == "-" else 1
        offset = sign * (int(zone[1:3]) * 3600 + int(zone[4:6]) * 60)
    try:
        moment = datetime(year, month, day, hour, minute, second, tzinfo=timezone.utc)
    except ValueError:
        return None
    return moment.timestamp() - offset + (float("0." + fraction) if fraction else 0.0)


def sarif_runs(sarif):
    """Preserve run-local tool identity, rule packs, properties and invocation outcomes."""
    out = []
    if isinstance(sarif, ValidatedScan):
        runs = ((context.run, context) for context in sarif.contexts)
    else:
        # Raw invocations may describe failed runs for which no score was issued.
        runs = ((run, None) for run in sarif.get("runs") or [])
    for number, (run, context) in enumerate(runs):
        tool = run.get("tool") or {}
        drv = tool.get("driver") or {}
        invocations = []
        for i, inv in enumerate(run.get("invocations") or []):
            if not isinstance(inv, dict):
                continue
            start, end = _utc_seconds(inv.get("startTimeUtc")), _utc_seconds(inv.get("endTimeUtc"))
            invocations.append({
                "start": inv.get("startTimeUtc"),
                "end": inv.get("endTimeUtc"),
                "seconds": round(end - start, 3) if start is not None and end is not None else None,
                "execution_successful": inv.get("executionSuccessful"),
                "exit_code": inv.get("exitCode"),
                "error_notifications": context.error_counts[i] if context else len(notification_errors(run, inv)),
            })
        unresolved = context.unresolved_base_ids if context else unresolved_bases(run)
        record = {
            "tool": drv.get("name"),
            "symbolic_source_root": bool(unresolved),
            "unresolved_base_ids": unresolved,
            "version": drv.get("semanticVersion") or drv.get("version"),
            "rule_packs": [
                {"name": ext.get("name"), "version": ext.get("semanticVersion") or ext.get("version")}
                for ext in tool.get("extensions") or []
                if isinstance(ext, dict)
            ],
            "source": run_source(sarif, number),
            "properties": {"run": run.get("properties"), "tool": tool.get("properties"), "driver": drv.get("properties")},
            "invocations": invocations,
        }
        if run.get("conversion") is not None:
            conversion = run["conversion"]
            driver = (conversion.get("tool") or {}).get("driver") or {}
            invocation = conversion.get("invocation") or {}
            record["conversion"] = {
                "tool": driver.get("name"),
                "version": driver.get("semanticVersion") or driver.get("version"),
                "execution_successful": invocation.get("executionSuccessful"),
                "exit_code": invocation.get("exitCode"),
            }
        out.append(record)
    return out


def run_lines(runs, limit=8):
    """Group identical invocations for display without truncating the JSON evidence."""
    packs = []
    counted: dict[str, int] = {}
    for run in runs:
        if run.get("unresolved_base_ids"):
            packs.append("  paths under %s are relative to the scanned source tree: the SARIF gives that base no location. Verify that every input covers the same suite." % ", ".join(run["unresolved_base_ids"]))
        text = ", ".join(" ".join(str(v) for v in (p["name"], p["version"]) if v) for p in run["rule_packs"])
        if text:
            packs.append("  rule packs of %s: %s" % (run["tool"] or "the tool", text))
        for inv in run["invocations"]:
            parts = []
            if inv["start"] or inv["end"]:
                parts.append("%s to %s" % (inv["start"] or "?", inv["end"] or "?") + (" (%s s)" % inv["seconds"] if inv["seconds"] is not None else ""))
            parts.append("completed: %s" % {True: "yes", False: "NO"}.get(inv["execution_successful"], "not stated"))
            if inv["exit_code"] is not None:
                parts.append("exit code %s" % inv["exit_code"])
            parts.append("%d error notification(s)" % inv["error_notifications"])
            counted[", ".join(parts)] = counted.get(", ".join(parts), 0) + 1
    lines = ["  invocation %s" % text if n == 1 else "  %d invocations, each %s" % (n, text) for text, n in counted.items()]
    if len(lines) > limit:
        lines[limit - 1 :] = ["  ... and %d more invocation groups, each listed in the --json report" % (len(lines) - limit + 1)]
    return list(dict.fromkeys(packs)) + lines


def input_metadata(records, sarif, key_name):
    """Use the digests of the bytes read for this run, even if a file has since changed."""
    kinds: dict[str, int] = {}
    undeclared = numeric_only = 0
    numeric_evidence = []
    for number, context in enumerate(validated_runs(sarif)):
        undeclared += context.undeclared_rule_findings
        numeric_only += context.numeric_only_cwe_findings
        for result, cwes in context.numeric_cwe_evidence:
            numeric_evidence.append({**run_source(sarif, number), "result": result, "cwes": list(cwes)})
        for kind, count in context.finding_kinds.items():
            kinds[kind] = kinds.get(kind, 0) + count
    runs = sarif_runs(sarif)
    tools = dict.fromkeys(" ".join(str(v) for v in (run["tool"], run["version"]) if v) for run in runs)
    return {
        "files": records,
        "tools": [label for label in tools if label],
        "benchmark_version": benchmark_version(key_name),
        "undeclared_rule_findings": undeclared,
        "numeric_only_cwe_findings": numeric_only,
        "numeric_cwe_evidence": numeric_evidence,
        "finding_kinds": dict(sorted(kinds.items())),
        "runs": runs,
    }


def report_header(report):
    scorer = report["scorer"]
    lines = [f"BenchProctor {scorer['name']} {scorer['version']}"]
    lines.append(f"  scorer sha256 {scorer['sha256']}")
    inputs = report.get("inputs")
    if inputs:
        lines += file_lines(inputs.get("files") or {})
        tools = inputs.get("tools") or []
        lines.append("  tool: " + (", ".join(tools) or "not named in the SARIF"))
        if len(tools) > 1:
            lines.append("  Results pool multiple tool names or versions. Check the scan configuration before comparison.")
        lines.append("  benchmark release: " + (inputs.get("benchmark_version") or "not named by the answer key's file name"))
        if inputs.get("benchmark_id"):
            lines.append("  benchmark folder: " + inputs["benchmark_id"])
        lines.append(f"  findings naming a rule their run does not declare: {inputs.get('undeclared_rule_findings', 0)}")
        if inputs.get("numeric_cwe_evidence"):
            lines.append(f"  findings with CWEs inferred from numeric rule IDs: {len(inputs['numeric_cwe_evidence'])} "
                         f"({inputs['numeric_only_cwe_findings']} with no other CWE evidence). Verify the tool's numbering convention.")
        if inputs.get("source_check"):
            lines.append("  source checks: " + inputs["source_check"])
            lines.append(f"  artifact SHA-256 comparisons: {inputs.get('artifact_hashes_checked', 0)}. Verify scan coverage independently.")
        kinds = inputs.get("finding_kinds", {})
        if kinds:
            lines.append("  findings by kind: " + ", ".join(f"{key}={n}" for key, n in kinds.items()))
        lines += run_lines(inputs.get("runs") or [])
    return lines

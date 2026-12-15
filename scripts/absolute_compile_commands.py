#!/usr/bin/env python3
"""Set each compile_commands.json working directory to its absolute folder.

Some tools resolve "." from the directory where the scan starts. This can
leave C and C++ files out of the scan. Verify the published checksums first,
then run this script on a working copy. It edits the databases in place.
Run it again after moving the copy.

Usage:
    python scripts/absolute_compile_commands.py [FOLDER ...]

With no FOLDER the search starts in the current directory and selects only
published databases listed in SHASUMS256.txt. Within a checkout that list
also governs siblings of Benchmarks/. For a detached database outside the
checkout, give its containing folder explicitly, using "." for the current
directory.

Each database must have one original working directory for all entries.
The script warns about missing listed databases. It does not check whether
the source files exist or whether a scan covers them.

Standard library only.
"""

from __future__ import annotations

import hashlib
import json
import math
import os
import re
import stat
import sys
import tempfile
from pathlib import Path, PurePosixPath, PureWindowsPath

_SCRIPT_DIR = str(Path(__file__).resolve().parent)
if sys.path[:1] != [_SCRIPT_DIR]:
    sys.path.insert(0, _SCRIPT_DIR)

from shared.errors import OK, Code, Refused, refusals_at
from shared.release import with_database_directory
from shared.reporting import CommandParser, run_main

_DATABASE = re.compile(r"standalone/(?:c|cpp)/(?:[^/]+/)?compile_commands\.json")
_KEY = re.compile(r"(?:standalone/[^/]+/[^/]+|applications/[^/]+)/expectedresults-[^/]+\.csv")


def _unique_fields(pairs):
    entry = dict(pairs)
    if len(pairs) != len(entry):
        raise Refused(Code.INVALID_DATABASE, "duplicate field in compile database")
    return entry


def _finite_number(value):
    number = float(value)
    if not math.isfinite(number):
        raise Refused(Code.INVALID_DATABASE, "non-finite number in compile database")
    return number


def _working_directory(folder: Path) -> str:
    path = str(folder.resolve())
    if path.startswith("\\\\?\\"):
        if path[4:8].upper() == "UNC\\":
            return "\\\\" + path[8:]
        if re.match(r"^[A-Za-z]:\\", path[4:]):
            return path[4:]
    return path


def _prepare(text: str, folder: Path, digest: str | None = None, *, for_write: bool = True) -> tuple[str, int]:
    try:
        entries = json.loads(text, object_pairs_hook=_unique_fields, parse_float=_finite_number, parse_constant=_finite_number)
    except (ValueError, RecursionError) as exc:
        raise Refused(Code.INVALID_DATABASE, str(exc)) from exc
    if not isinstance(entries, list) or not entries:
        raise Refused(Code.INVALID_DATABASE, "a compile_commands.json holds a nonempty list of entries")
    directories = set()
    for n, entry in enumerate(entries):
        if not isinstance(entry, dict) or not isinstance(entry.get("file"), str) or not entry["file"].strip():
            raise Refused(Code.INVALID_DATABASE, f"entry {n} must be an object naming a file")
        current = entry.get("directory")
        if not isinstance(current, str) or not (current == "." or PurePosixPath(current).is_absolute() or PureWindowsPath(current).is_absolute()):
            raise Refused(Code.INVALID_DATABASE, f"entry {n} needs directory '.' or a previous absolute folder")
        directories.add(current)
        args = entry.get("arguments")
        command = entry.get("command")
        if command is None and args is None:
            raise Refused(Code.INVALID_DATABASE, f"entry {n} has neither command nor arguments")
        if command is not None and (not isinstance(command, str) or not command.strip()):
            raise Refused(Code.INVALID_DATABASE, f"entry {n} has an invalid command")
        if args is not None and (not isinstance(args, list) or not args or not all(isinstance(arg, str) for arg in args)):
            raise Refused(Code.INVALID_DATABASE, f"entry {n} has invalid arguments")
    if for_write and len(directories) != 1:
        raise Refused(Code.INVALID_DATABASE, "the entries disagree on their original directory")

    # Preserve all other bytes so even a moved copy can prove its original checksum.
    if digest:
        original = text if "." in directories else with_database_directory(text, entries, ".")
        raw = original.encode("utf-8")
        if hashlib.sha256(raw).hexdigest() != digest:
            if b"\r\n" in raw and hashlib.sha256(raw.replace(b"\r\n", b"\n")).hexdigest() == digest:
                raise Refused(Code.CHECKSUM_MISMATCH, "database differs from its published SHA-256 only by CRLF line endings. Restore the published LF bytes before rewriting")
            raise Refused(Code.CHECKSUM_MISMATCH, "database differs from its published SHA-256")
    return with_database_directory(text, entries, _working_directory(folder)), len(entries)


def absolute_entries(text: str, folder: Path) -> str:
    """Inspect all target paths even when the original working directories disagree."""
    return _prepare(text, folder, for_write=False)[0]


def _linked(path: Path) -> bool:
    # Comparing a resolved path's spelling would reject a change of case on APFS.
    if path.is_symlink():
        return True
    if sys.platform == "win32":
        try:
            return path.lstat().st_reparse_tag == stat.IO_REPARSE_TAG_MOUNT_POINT
        except FileNotFoundError:
            return False
    return False


def _checked_text(database: Path) -> str:
    if _linked(database) or _linked(database.parent):
        raise Refused(Code.LINKED_PATH, f"refusing a linked database or folder: {database}")
    if not database.is_file():
        raise Refused(Code.DATABASE_UNREADABLE, f"expected a regular database: {database}")
    return database.read_bytes().decode("utf-8")


def _replace(database: Path, text: str) -> None:
    """Replace one validated file atomically, retaining its permissions."""
    mode = stat.S_IMODE(database.stat().st_mode)
    f = tempfile.NamedTemporaryFile(dir=database.parent, delete=False)
    temp = Path(f.name)
    try:
        with f:
            f.write(text.encode("utf-8"))
        temp.chmod(mode)
        temp.replace(database)
    finally:
        temp.unlink(missing_ok=True)


def _listed(base: Path):
    sums = base / "SHASUMS256.txt"
    if _linked(sums):
        raise Refused(Code.LINKED_PATH, f"refusing a linked checksum file: {sums}")
    if not sums.is_file():
        return None
    try:
        lines = sums.read_text(encoding="utf-8").splitlines()
    except (OSError, UnicodeDecodeError) as exc:
        raise Refused(Code.CHECKSUM_UNREADABLE, f"{sums}: {exc}") from exc
    records = [line.split(None, 1) for line in lines if line.strip()]
    # Unpacked archives can be renamed. Their checksum paths still identify
    # the release layout, unlike another project's compile_commands.json.
    if base.name.casefold() != "benchmarks":
        names = (fields[1].lstrip("*") for fields in records if len(fields) == 2)
        if not any(_DATABASE.fullmatch(name) or _KEY.fullmatch(name) for name in names):
            return None
    listed = {}
    for fields in records:
        if len(fields) != 2:
            raise Refused(Code.INVALID_CHECKSUM, f"invalid checksum in {sums}: {fields[0]}")
        digest, rel = fields
        if rel.startswith("*"):
            rel = rel[1:]
        if not rel.endswith("compile_commands.json"):
            continue
        path = base / rel
        if (rel.startswith("/") or not re.fullmatch("[0-9a-fA-F]{64}", digest) or "\\" in rel or ":" in rel or
                path.name != "compile_commands.json" or base not in path.parents or ".." in path.parts or path in listed):
            raise Refused(Code.INVALID_CHECKSUM, f"invalid database record in {sums}: {digest}  {rel}")
        if _DATABASE.fullmatch(rel):
            listed[path] = digest.lower()
    return listed


def _within(root: Path, path: Path) -> bool:
    # A case-insensitive file system takes a folder spelled another way than the checksum list spells it.
    return root in path.parents or any(parent.name.casefold() == root.name.casefold() and parent.is_dir() and
                                       os.path.samefile(parent, root) for parent in path.parents)


def _selection(root: Path, listed):
    for path, digest in listed.items():
        if not _within(root, path):
            continue
        # The selected root was validated before resolution. A mounted volume
        # above it does not redirect any file within the selection.
        for part in (path, *path.parents):
            if len(part.parts) < len(root.parts):
                break
            if _linked(part):
                raise Refused(Code.LINKED_PATH, f"refusing a linked database or folder: {path}")
        if not path.exists():
            print(f"absolute_compile_commands.py: absent from checkout: {path}", file=sys.stderr)
            continue
        yield path, digest


def _walk_error(error):
    raise error


def _checkout_list(folder):
    base = folder / "Benchmarks"
    sums = base / "SHASUMS256.txt"
    if not sums.is_file() and not sums.is_symlink():
        return None
    if _linked(base):
        raise Refused(Code.LINKED_PATH, f"refusing a linked folder: {base}")
    return _listed(base)


def _selected_folder(folder: Path) -> Path:
    # Resolving first could turn a suite reached through a link into an unrelated
    # detached folder. Links above the checkout, such as a linked home, are fine.
    selected = folder.absolute()
    link = None
    for base in (selected, *selected.parents):
        if _linked(base):
            link = base
        if link and (base == selected or base.name.casefold() == "benchmarks" or (base / "SHASUMS256.txt").is_file()):
            raise Refused(Code.LINKED_PATH, f"refusing a linked folder: {link}")
    return selected.resolve()


def _databases(folder: Path, *, allow_detached: bool):
    root = _selected_folder(folder)
    for base in (root, *root.parents):
        listed = _listed(base)
        if listed is None:
            listed = _checkout_list(base)
        if listed is not None:
            yield from _selection(root, listed)
            return
    direct = root / "compile_commands.json"
    if allow_detached and (direct.is_file() or direct.is_symlink()):
        yield direct, None
        return
    for directory, subdirs, files in os.walk(root, onerror=_walk_error):
        base = Path(directory)
        listed = _listed(base) if base != root and "SHASUMS256.txt" in files else None
        if listed is None and "Benchmarks" in subdirs:
            listed = _checkout_list(base)
        if listed is not None:
            subdirs.clear()
            yield from _selection(base, listed)
            continue


def main(argv: list[str] | None = None) -> int:
    return run_main(_main, argv, "absolute_compile_commands.py")


def _main(argv):
    parser = CommandParser(
        prog="absolute_compile_commands.py", allow_abbrev=False,
        description="Set each compile_commands.json working directory to its absolute folder.",
        epilog="A checkout's SHASUMS256.txt limits selection to listed databases, even in folders beside Benchmarks/. "
        "For a detached database outside the checkout, give its folder explicitly. "
        "Verify SHASUMS256.txt first and use a working copy. This edits tracked files and can block a later git pull. "
        "Each database must have one original working directory. The script warns about missing databases. "
        "Check for missing source files and verify scan coverage separately. "
        "Exit status is 0 on success, 1 on a broken output pipe, and 2 on refused input or command-line errors.",
    )
    parser.add_argument("folders", metavar="FOLDER", nargs="*", type=Path,
                        help="checkout, suite or explicit detached database directory (default: published databases under the current directory)")
    parser.add_argument("--json", action="store_true", help="write a JSON summary or structured refusal")
    args = parser.parse_args(argv)
    databases: dict[Path, str | None] = {}
    pending = []
    try:
        for folder in args.folders or [Path(".")]:
            if not folder.is_dir():
                raise Refused(Code.INVALID_PATH, f"not a folder: {folder}")
            selected = list(_databases(folder, allow_detached=bool(args.folders)))
            if not selected:
                raise Refused(Code.NO_DATABASE, f"{folder}: no selected compile_commands.json. Give a published benchmark root or an explicit detached database folder outside the checkout")
            for path, digest in selected:
                previous = databases.get(path)
                if previous and digest and previous != digest:
                    raise Refused(Code.INVALID_CHECKSUM, f"conflicting published SHA-256 values for {path}")
                databases[path] = previous or digest
        for database, digest in sorted(databases.items()):
            old = _checked_text(database)
            with refusals_at(database):
                new, count = _prepare(old, database.parent, digest)
            pending.append((database, new if old != new else None, count))
    except (OSError, UnicodeError, RuntimeError) as exc:
        raise Refused(Code.DATABASE_UNREADABLE, str(exc)) from exc

    for database, new, count in pending:
        if new is not None:
            try:
                _replace(database, new)
            except OSError as exc:
                raise Refused(Code.OUTPUT_UNWRITABLE, f"{database}: {exc}. Recheck the full selection") from exc
    if args.json:
        print(json.dumps({"databases": [{"path": str(path), "entries": n, "changed": new is not None}
                                        for path, new, n in pending]}))
    else:
        for database, _, count in pending:
            print(f"{database}: {count} entries")
        print(f"absolute_compile_commands.py: {len(databases)} database(s) checked")
    return OK


if __name__ == "__main__":
    raise SystemExit(main())

"""Read answer keys and bind them to the release inventory."""

from __future__ import annotations

import csv
import hashlib
import json
import os
import re
import stat
from pathlib import Path, PurePosixPath, PureWindowsPath

from .cwe import CWE_FAMILIES, CWE_PARENTS, ENTRY_FAMILIES
from .errors import Code, Refused

_KEY_COUNT = re.compile(r"(\d+) test cases\b")
_KEY_VERSION = re.compile(r"expectedresults(?:-chains)?-(\d{4}\.\d{2}\.\d{2}(?:\.\d+)?)\.csv$")
_DIRECTORY = re.compile(r'("directory"\s*:\s*)("(?:[^"\\]|\\.)*")')


def with_database_directory(text, entries, directory):
    """Change only the top-level working directory string in each command."""
    encoded = json.dumps(directory)
    updated, count = _DIRECTORY.subn(lambda m: m[1] + encoded, text)
    if count != len(entries) or json.loads(updated) != [dict(entry, directory=directory) for entry in entries]:
        raise Refused(Code.INVALID_DATABASE, "expected one top-level directory field per entry")
    return updated


def verified_database_copy(scope, digest, published):
    """Require the scan's exact bytes and a reversible directory-only rewrite."""
    if not scope or not scope.directory or scope.folder[:2] not in (("standalone", "c"), ("standalone", "cpp")):
        return False
    path = scope.directory / "compile_commands.json"
    try:
        if not stat.S_ISREG(path.lstat().st_mode):
            return False
        data = path.read_bytes()
        if hashlib.sha256(data).hexdigest() != digest:
            return False
        text = data.decode("utf-8")
        rows = json.loads(text)
        if not isinstance(rows, list) or not rows or not all(isinstance(row, dict) for row in rows):
            return False
        directory = rows[0].get("directory")
        if not isinstance(directory, str) or not (PurePosixPath(directory).is_absolute() or PureWindowsPath(directory).is_absolute()):
            return False
        if text != with_database_directory(text, rows, directory):
            return False
        original = with_database_directory(text, rows, ".")
        return hashlib.sha256(original.encode("utf-8")).hexdigest() == published
    except (OSError, ValueError, RecursionError, Refused):
        return False


def benchmark_version(key_name):
    """The release an answer key belongs to, read from its file name
    (``expectedresults-2026.12.01.csv``); None for a key renamed since."""
    m = _KEY_VERSION.search(str(key_name))
    return m.group(1) if m else None


def check_count(comment, actual, name):
    count = _KEY_COUNT.match(comment)
    if count:
        digits = count.group(1)
        if len(digits) > 18 or not digits.isascii():
            raise Refused(Code.INVALID_KEY, "%s: invalid test case count" % name)
        if int(digits) < actual:
            raise Refused(Code.KEY_COUNT_MISMATCH, f"{name} says it holds {digits} test cases and holds {actual}")
        if int(digits) > actual:
            raise Refused(Code.KEY_TRUNCATED, "%s says it holds %s test cases and holds %d: it was cut short or edited "
                          "(a key cut down on purpose must drop that line)" % (name, digits, actual))


def csv_cells(line, where):
    """Read a single line of an answer key, including quoted fields."""
    try:
        return [cell.strip() for cell in next(csv.reader([line], strict=True))]
    except csv.Error as exc:
        raise Refused(Code.INVALID_KEY_LAYOUT, "%s: invalid CSV: %s" % (where, exc)) from exc


def read_text_file(path, records=None, label=None, *, code=Code.KEY_UNREADABLE):
    """Read UTF-8 and optionally record the digest of exactly the bytes parsed."""
    try:
        with open(path, "rb") as fh:
            data = fh.read()
        if records is not None:
            records[label] = {"name": os.path.basename(str(path)), "sha256": hashlib.sha256(data).hexdigest()}
        if data.startswith((b"\xff\xfe", b"\xfe\xff")):
            raise Refused(code, "%s is UTF-16 text and the scorers read UTF-8: save it as UTF-8 (Windows PowerShell 5.1 writes UTF-16 with >)" % path)
        return data.decode("utf-8-sig")
    except (OSError, UnicodeDecodeError) as exc:
        raise Refused(code, "cannot read %s: %s" % (path, exc)) from exc


class ReleaseScope:
    """The key's directory and other named suites or graphs in this release."""

    def __init__(self, folder, directory=None):
        self.directory = directory
        self.folder = tuple(part.casefold() for part in folder)
        self.others = set()
        self.languages = {self.folder[1]} if len(self.folder) == 3 else set()
        self.files = None

    def relative(self, parts, uri):
        """Return the exact path under a named release folder, or None for a rebased root."""
        anchor = self._anchor(parts, uri)
        return parts[anchor[1]:] if anchor else None

    def canonical_root(self, parts, full_path):
        """Fold only the recognized release folders, retaining checkout and source case."""
        anchor = self._anchor(full_path, "/".join(full_path))
        if not anchor or anchor[1] > len(parts):
            return parts
        start, end = anchor
        return parts[:start] + tuple(p.casefold() for p in parts[start:end]) + parts[end:]

    def _anchor(self, parts, uri):
        folded = tuple(p.casefold() for p in parts)
        target = self.folder
        for at, name in enumerate(folded):
            if name == "benchmarks" and at + 1 < len(parts) and folded[at + 1] in ("standalone", "applications", target[0]):
                start = at + 1
            elif (name == "standalone" and len(target) == 3 and target[0] == name and
                  at + 3 < len(parts) and folded[at + 1] in self.languages):
                start = at
            else:
                continue
            if folded[start:start + len(target)] != target:
                raise Refused(Code.WRONG_BENCHMARK, "reported path %r does not belong to Benchmarks/%s" % (uri, "/".join(target)))
            return at, start + len(target)
        for width in range(len(target), 0, -1):
            for at in range(len(parts) - width):
                prefix = folded[at:at + width]
                if width == 1 and prefix[0] in ("standalone", "applications") and prefix != target[-1:]:
                    continue
                # One folder name alone also names any folder above the release (a
                # checkout under /tmp/flask): it counts only where a relative path starts
                # with it, or before a file the release's SHASUMS256.txt lists.
                known = width > 1 or at == 0 or (self.files is not None and folded[at + 1:] in self.files)
                if prefix == target[-width:] and known:
                    return at, at + width
                if prefix in self.others and known:
                    raise Refused(Code.WRONG_BENCHMARK, "reported path %r names %s but the key belongs to %s" %
                                  (uri, "/".join(prefix), "/".join(target)))
        return None


def release_layout(parts):
    """Whether a key's path below a folder is where a release keeps its keys:
    standalone/<language>/<folder>/<key> or applications/<graph>/<key>."""
    return len(parts) == {"standalone": 4, "applications": 3}.get(parts[0], 0)


def resolve_key(path):
    """Use the target for input bytes, release identity and source discovery."""
    try:
        return Path(path).resolve(strict=True)
    except (OSError, RuntimeError) as exc:
        raise Refused(Code.KEY_UNREADABLE, f"cannot read {path}: {exc}") from exc


def _has_checksums(folder):
    path = folder / "SHASUMS256.txt"
    try:
        mode = path.lstat().st_mode
    except FileNotFoundError:
        return False
    if not stat.S_ISREG(mode):
        raise Refused(Code.CHECKSUM_UNREADABLE, f"{path} must be a regular checksum file")
    return True


def published_files(keys, records):
    """Bind resolved keys to the published paths and their byte digests."""
    try:
        folder = next(iter(keys.values())).parent
        # A release keeps its keys in one layout under a checkout's Benchmarks folder or
        # under an unpacked archive's root. Ignore unrelated Benchmarks directories.
        base = next((p for path in keys.values() for p in path.parent.parents
                     if release_layout(path.relative_to(p).parts) and
                     (p.name == "Benchmarks" or _has_checksums(p))), None)
        if base is None:
            for path in keys.values():
                for parent in path.parent.parents:
                    if (path.relative_to(parent).parts[0] in ("standalone", "applications")
                            and _has_checksums(parent)):
                        raise Refused(Code.INVALID_KEY_LAYOUT, f"{path} is outside the published key layout under {parent}")
            if folder.parent.name == "applications":
                if any(path.parent != folder for path in keys.values()):
                    raise Refused(Code.KEY_MISMATCH, "application keys must belong to the same graph")
                return None, ReleaseScope(folder.parts[-2:])
            if folder.parent.parent.name == "standalone":
                return None, ReleaseScope(folder.parts[-3:])
            return None, None
        if any(path.parent != folder for path in keys.values()):
            raise Refused(Code.KEY_MISMATCH, "published answer keys must belong to the same folder")
        relative_folder = folder.relative_to(base)
        scope = ReleaseScope(relative_folder.parts, folder)
        if not _has_checksums(base):
            raise Refused(Code.CHECKSUM_UNREADABLE, f"missing {base / 'SHASUMS256.txt'} for a published answer key")
        key_names = {path.name for path in keys.values()}
        prefix = relative_folder.as_posix() + "/"
        checks = {}
        for line in read_text_file(base / "SHASUMS256.txt", records, "checksum list", code=Code.CHECKSUM_UNREADABLE).splitlines():
            if not line.strip():
                continue
            fields = line.split(None, 1)
            if len(fields) != 2 or not re.fullmatch("[0-9a-fA-F]{64}", fields[0]):
                raise Refused(Code.INVALID_CHECKSUM, "invalid SHASUMS256.txt record")
            name = fields[1][1:] if fields[1].startswith("*") else fields[1]
            if name.endswith(".csv"):
                directory, _, filename = name.rpartition("/")
                if filename in key_names or benchmark_version(filename):
                    parts = tuple(directory.casefold().split("/"))
                    if len(parts) == len(scope.folder) and parts != scope.folder:
                        scope.others.update(parts[i:] for i in range(len(parts)))
                        if len(parts) == 3 and parts[0] == "standalone":
                            scope.languages.add(parts[1])
            if name.startswith(prefix):
                relative = name[len(prefix):]
                if relative in checks:
                    raise Refused(Code.INVALID_CHECKSUM, "duplicate checksum for %s" % name)
                checks[relative] = fields[0].lower()
        for label, path in keys.items():
            if checks.get(path.name) != records[label]["sha256"]:
                data = path.read_bytes()
                if b"\r\n" in data and hashlib.sha256(data.replace(b"\r\n", b"\n")).hexdigest() == checks.get(path.name):
                    raise Refused(Code.CHECKSUM_MISMATCH, f"{path} differs from SHASUMS256.txt by CRLF line endings. Check Git core.autocrlf and restore the published LF bytes")
                raise Refused(Code.CHECKSUM_MISMATCH, "%s does not match this release's SHASUMS256.txt: restore the published key, or score a changed copy from a folder outside the release" % path)
        scope.files = {tuple(part.casefold() for part in name.split("/")) for name in checks}
        return {tuple(name.split("/")): digest for name, digest in checks.items()}, scope
    except (OSError, RuntimeError) as exc:
        raise Refused(Code.CHECKSUM_UNREADABLE, "cannot check the release files: %s" % exc) from exc


def check_published_classes(classes, entries=()):
    missing = set(classes) - (CWE_FAMILIES.keys() & CWE_PARENTS.keys())
    doors = set(entries) - ENTRY_FAMILIES.keys()
    if missing or doors:
        problems = []
        if missing:
            problems.append("missing family or parent mapping for %s" % sorted(missing))
        if doors:
            problems.append("missing front-door family for %s" % sorted(doors))
        raise Refused(Code.UNSUPPORTED_CWE, "published key contains unsupported CWEs: " + ", ".join(problems))


def sha256_of(path):
    h = hashlib.sha256()
    try:
        with open(path, "rb") as fh:
            for chunk in iter(lambda: fh.read(65536), b""):
                h.update(chunk)
    except OSError as exc:
        raise Refused(Code.SOURCE_UNREADABLE, "cannot read %s: %s" % (path, exc)) from exc
    return h.hexdigest()

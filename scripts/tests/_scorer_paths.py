"""Locate the scoring tools in the source tree and in a release."""

from pathlib import Path

HERE = Path(__file__).resolve().parent
if HERE.parts[-2:] not in (("release_assets", "tests"), ("scripts", "tests")):
    raise ImportError(f"Unexpected scorer test directory: {HERE}")
SCRIPTS = HERE.parent

if not (SCRIPTS / "shared" / "__init__.py").is_file():
    raise ImportError(f"Missing shared package under {SCRIPTS}")

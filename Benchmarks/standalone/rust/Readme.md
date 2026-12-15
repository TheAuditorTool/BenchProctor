# BenchProctor 2026.12.15 -- rust (curated tier)

SAST benchmark bundle. Frameworks: actix_web, actix_web-legacy, axum, axum-legacy.

`<framework>/testcode/` holds labeled vulnerable/safe test cases; each
`<framework>/expectedresults-2026.12.15.csv` is the ground truth (test name, category, vulnerable,
CWE, and how the case is wired into its folder's router, its mount form).
`scripts/score_standalone.py` scores a tool's SARIF output against that CSV
for every standalone folder. Keep `scripts/shared/` beside the scorer.
It uses only the Python standard library.

## Generations

Each framework is drawn in each of its API generations, one folder per generation:
`<framework>` is the modern line, `<framework>-lts` the long-term-support line where the
project has one, and `<framework>-legacy` an older line still widely deployed. The classes,
labels and controls are the same in every generation; what differs is how the code is
written: the framework release, the language level and the library APIs. Each folder has its
own ground truth, build files and dependency pins, and is drawn separately, so the folders
hold different cases.

| Folder | Generation | Line |
|---|---|---|
| `actix_web` | modern | actix-web 4.18, rand 0.10, RustCrypto 0.11, edition 2024 |
| `actix_web-legacy` | legacy | actix-web 4 with rand 0.8, the RustCrypto 0.10 suite, edition 2021 |
| `axum` | modern | axum 0.8 ({param} paths) |
| `axum-legacy` | legacy | axum 0.7 (:param paths), rand 0.8, RustCrypto 0.10 |

## Notes on the labels

- **Weak hashes are labeled by the primitive, not by the purpose.** A case that digests
  data with a broken hash function is `weakhash` (CWE-328) whatever the digest is used
  for; its safe twin uses a strong one. A tool that judges a hash by what it protects
  will disagree on the cases whose digest serves no security purpose.
- **Password storage is the one hash class labeled by purpose.** A password stored with a
  fast hash, however strong the primitive, is `weak_password_hash` (CWE-916); its safe twin
  uses an adaptive password hash at a current cost. A `weakhash` case never hashes a
  credential.
- **Rust integer overflow assumes a release build.** `cargo build --release` leaves
  overflow checks off, so the arithmetic in these cases wraps, as a service built for
  deployment does; a default `cargo build` turns the checks on and the same arithmetic
  panics instead.

## Scan and score

1. Scan one generation's `testcode/` directory and export SARIF 2.1.0.
   In a container, mount the generation folder at `/src` and scan `/src/testcode/`.
   Keep `testcode/` in absolute paths. Case numbers and relative paths repeat
   across suites. Save the suite path, source hashes and list of analyzed files.
2. Check coverage and include every SARIF file from that scan. Pass them together
   or give the scorer their directory. Use the key from the scanned folder.
   For example, run this from the repository root.

       python scripts/score_standalone.py your_results.sarif Benchmarks/standalone/rust/actix_web/expectedresults-2026.12.15.csv

The scorer reports pooled and category-averaged Youden's J (TPR minus FPR).
Flagging every case and flagging none both score 0%. A perfect result scores +100%.
By default a finding must name the case's CWE family. Findings in shared helpers can reach
cases through code flows or related locations.
When the scored cases use multiple mount forms, the report shows TPR and FPR
for each. Check class mix and scan coverage before interpreting differences.

Use `--categories` or `--skip-categories` to declare the tool's scope.
If findings reach no case, verify coverage before using
`--accept-no-case-findings`. This option cannot override conflicting suite paths.
Verify the scorer with `python scripts/score_standalone.py --selftest`.
The rules are in `Scoring.md` in the repository root.

## Contents and integrity

- `benchproctor-manifest.json` lists the version, suite counts, answer-key hashes
  and any required native libraries or tools.
- Before modifying any files, verify the benchmark tree from the repository root
  with `(cd Benchmarks && sha256sum -c SHASUMS256.txt)`.
- Verify the scorer separately. Compare `scorer.sha256` from the `--json` report
  with the published digest for `score_standalone.py` in `Changelog.md`.

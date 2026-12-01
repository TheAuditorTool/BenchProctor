# BenchProctor 2026.12.01 -- c (curated tier)

SAST benchmark bundle. Frameworks: standalone, standalone-legacy.

`<framework>/testcode/` holds labeled vulnerable/safe test cases; each
`<framework>/expectedresults-2026.12.01.csv` is the ground truth (test name, category, vulnerable,
CWE, and how the case is wired into its folder's router, its mount form). The
bundled `score_sarif.py` (stdlib only, no install) scores a tool's SARIF output
against that CSV.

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
| `standalone` | modern | C17 |
| `standalone-legacy` | legacy | C99 |

## Prerequisites

Some cases call a third-party library, because the standard library has no SQL,
HTTP or cryptography API. A tool that compiles the cases, or resolves their
`#include` lines, needs these libraries' development headers:

| Library | Fedora / RHEL | Debian / Ubuntu | Files |
|---|---|---|---|
| OpenSSL | `openssl-devel` | `libssl-dev` | 140 |
| SQLite 3 | `sqlite-devel` | `libsqlite3-dev` | 60 |
| libcurl | `libcurl-devel` | `libcurl4-openssl-dev` | 40 |

    dnf install openssl-devel sqlite-devel libcurl-devel
    apt install libssl-dev libsqlite3-dev libcurl4-openssl-dev

`benchproctor-manifest.json` lists the headers each framework's files include.

## Scan and score

1. Point your SAST tool at a framework's `testcode/` directory and export
   SARIF 2.1.0.
2. Score it against that framework's ground truth:

       python score_sarif.py your_results.sarif standalone/expectedresults-2026.12.01.csv

The scorer prints category-averaged and flat TPR/FPR and a Youden-style score
(TPR - FPR); +100% is perfect, and 0% means no measured discrimination (flagging
every case and flagging none both score 0%). A case counts as detected when a
finding on its file names its CWE or a narrower form of it; naming precision,
reported beside the score, says how precisely the detections named their class,
and where a folder wires its cases more than one way the rates per mount form
are printed beside it too.
`--categories` or `--skip-categories` scores only the categories a tool declares
in scope. Scan one framework folder per SARIF: test names restart in every folder,
so a SARIF that reaches the cases under two folders is refused, and a SARIF whose
findings land on none of the key's cases is refused rather than scored 0, so a
mis-scan is visible. Verify the bundled scorer with `python score_sarif.py
--selftest`. The rules are in `SCORING.md` in the repository root.

## Contents and integrity

- `benchproctor-manifest.json` -- version, per-framework counts, SHA-256 checksums,
  and the libraries each framework's case files include.
- `score_sarif.py` -- the stdlib scorer.
- Every file is listed with its SHA-256 in the `SHASUMS256.txt` at the root of the release
  (`sha256sum -c SHASUMS256.txt` from there).

This bundle contains no answer key beyond the public ground-truth CSV.

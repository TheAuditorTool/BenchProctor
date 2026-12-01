# Using BenchProctor

The operational guide: how to pick the cases you want, run a scanner against them, and read the
score. For what the release is and why it is built the way it is, see [README.md](README.md); for
the release history, see [changelog.md](changelog.md).

The current release is `2026.12.01`, a fresh draw scored by scorer 2.0: 15,372 standalone cases,
one file per case, in all 11 languages, and 368 multi-service applications. It is published as
plain files in `Benchmarks/`; nothing needs unpacking. Earlier releases are under
[`archive/`](archive/), one zip per release.

## 1. Pick your cases

A standalone language folder holds every framework for that language, one folder per framework
and API generation, so you choose the framework and the generation inside it.

```
Benchmarks/standalone/<language>/
Benchmarks/applications/
```

- "I want Java" -> `Benchmarks/standalone/java/`, then `spring/` (Spring Boot 4.1 on Java 25),
  `spring-lts/` (Boot 3.5 on Java 21) or `spring-legacy/` (Boot 2.7 on Java 11), or the same three
  for `jakarta`.
- "I want Python, FastAPI" -> `Benchmarks/standalone/python/fastapi/` (FastAPI 0.161 with
  pydantic 2) or `fastapi-legacy/` (FastAPI 0.99 with pydantic 1).
- "I want the multi-service applications" -> `Benchmarks/applications/`, then one service-graph
  folder in it.

`<framework>` is always the modern generation, `<framework>-lts` the long-term-support line where
the project has one, and `<framework>-legacy` an older line that is still widely deployed. The
README's [Generations](README.md#generations) table lists every line, and each language folder's
README lists the folders it holds.

## 2. What is inside a standalone language folder

Labels live only in the CSV answer keys. The test files themselves carry no comments beyond a
one-line license header, no CWE tags and no label-bearing names, so you cannot infer a label from a
file.

```
Benchmarks/standalone/<language>/
  score_sarif.py                     the scorer (standard-library Python, no dependencies)
  benchproctor-manifest.json         version, per-folder counts, generation and line, checksums, C/C++ libraries
  README.md                          folder-local notes, including what each generation folder targets
  <framework>[-legacy|-lts]/
    testcode/                        the cases you scan
    expectedresults-2026.12.01.csv   the answer key for this folder
```

Each answer-key row is `test name, category, real vulnerability, CWE, mount form`. The fifth
column says how the case is wired into its folder's router: in the JavaScript and TypeScript
folders, an inline `require`, a top-level or destructured `require`, a named or namespace import, a
sub-router module (`router_1.js` and so on beside the cases) or a route table; `fixed` in a folder
whose framework wires every case one way. Tools and scorers that read four columns are unaffected.

Every framework folder except C, C++ and Bash also carries its language's dependency manifest next
to `testcode/`, listing the packages its cases import at exact versions of that generation's line:
`pom.xml`, `go.mod` and `go.sum`, `Cargo.toml`, `requirements.txt`,
`package.json`, `composer.json` or `Gemfile`. Install from it when your tool resolves types or you
want to run a case. Some frameworks carry other build files their toolchain needs, such as
`tsconfig.json`. None of them hold labels.

Compiling some C cases needs a library's development headers (SQLite, libcurl and OpenSSL),
because the C standard library has no SQL, HTTP or cryptography API; the C++ cases include only
standard and POSIX headers. See
[C and C++ prerequisites](README.md#c-and-c-prerequisites) for the install commands.

## 3. Run and score a standalone folder

```bash
# scan one folder's testcode and export SARIF 2.1.0
your-tool scan Benchmarks/standalone/java/spring/testcode --format sarif -o results.sarif

# score against that folder's answer key
python Benchmarks/standalone/java/score_sarif.py results.sarif \
  Benchmarks/standalone/java/spring/expectedresults-2026.12.01.csv
```

Score each generation folder against its own answer key: test names restart in every folder, so
one SARIF file per folder keeps the matching unambiguous.

The scorer matches a finding to a case by file, and counts the case as detected when the finding
names its CWE or a narrower form of it (the CWE families are listed in [SCORING.md](SCORING.md)). It
reads every CWE a finding names from the SARIF `ruleId`, the result or rule `properties` or `tags`
(for example `external/cwe/cwe-089`), or the CWE taxonomy. If your tool emits no CWE at all, add
`--match-mode filename`: any finding on a vulnerable file then counts. That mode rewards
over-flagging, so prefer the default when your tool emits CWEs. A SARIF that reaches the cases under
two folders is refused: scan and score one folder at a time.

If your tool does not attempt some classes, declare its scope: `--skip-categories ldapi,sqli`
leaves those classes out, and `--categories null_deref,use_after_free` scores only those. The
summary names every class left out. The scorer in `scripts/` and the copy in every language
folder have these options.

### Reading the output

The scorer prints a confusion matrix and, from it, three numbers:

- `TPR` (true-positive rate): the share of vulnerable cases your tool flagged.
- `FPR` (false-positive rate): the share of safe cases your tool flagged.
- `J` (Youden's J = TPR - FPR): the headline score.
- Naming precision, beside the score and never part of it: 1.0 when every detection named its class
  and no other, lower when findings named several classes at once.

`J` is reported two ways. **Category-averaged** weights each class equally, so a few large classes
cannot dominate; **flat aggregate** weights every case equally. A perfect tool scores `J = +100%`.
A flag-everything or flag-nothing tool scores `0%`, because its TPR and FPR are equal. A tool that
flags safe code and misses real bugs scores below zero.

A framework's 20 vulnerable and 20 safe cases per class are split across its generations: 10 and
10 per folder over two generations, 7, 7 and 6 over three (15 in C, 12 in C++). One case moves one
class in one folder by ten points (about fifteen with seven per side), and the folder's headline
score by under one point.

## 4. The applications

```
Benchmarks/applications/
  score_apps.py                             the scorer (standard-library Python, no dependencies)
  benchproctor-manifest.json                version, counts, SHA-256 checksums
  README.md                                 folder-local notes
  <service-graph>/
    applications/<application>/             one project: docker-compose.yml and services/<service>/
    expectedresults-2026.12.01.csv          one row per labeled flow: its file and its sink statement's lines
    expectedresults-chains-2026.12.01.csv   the service graph and whether the chain completes
```

Each application is written in one generation of both its services, legacy or modern, and each
graph holds both; a service's dependency manifest, lockfile and Dockerfile name the releases it
targets. Scan a service graph's `applications/` directory as one tree, then score it:

```bash
your-tool scan Benchmarks/applications/nestjs-spring/applications --format sarif -o results.sarif
python Benchmarks/applications/score_apps.py \
  --flows  Benchmarks/applications/nestjs-spring/expectedresults-2026.12.01.csv \
  --chains Benchmarks/applications/nestjs-spring/expectedresults-chains-2026.12.01.csv \
  --tool-sarif results.sarif
```

The scorer reports a triple and never averages it into one number:

- **Flow judgment** (Youden's J): did the tool decide correctly whether each labeled flow is
  exploitable?
- **CWE identification**: for the flows it judged correctly, did it name the right CWE? Naming the
  flow's CWE or a narrower form of it scores 1; naming its parent in the CWE hierarchy scores a half.
  Naming precision, beside it and never in it: 1.0 when a flow's findings name its class and no
  other, 1/k when they name k classes.
- **Chain reconstruction**: how much of the service graph did the tool recover, and did it name the
  weakness at the entry that makes the rest reachable? Each application is scored against what it
  can give, so a perfect answer scores 1.0 on every application, with or without a front door; an
  application whose flow judgment is below the floor scores 0 and stays in the mean. Beside it:
  planted-CWE recall (how many of each application's planted weaknesses the tool named, each by a
  finding on the sink statement of the flow that plants it), chain J (completed chains claimed
  against blocked chains left unclaimed; a chain is claimed only when the tool's code flows cover
  every edge of it), front-door J (weak front doors reported against controlled ones), and chain
  precision.

A finding judges a flow when it is on the flow's file and its line is inside the flow's sink
statement: the answer key's `line` to `line_end`, the first and last line of the statement that
performs the flow's dangerous operation (one line for most flows; more where the statement opens a
block or continues its arguments). Each flow is judged once. A second finding on a judged flow, and
a finding on no declared flow (a Dockerfile, a lockfile, a dependency advisory), are reported and
never counted as false positives. The entry weakness counts only from a finding on the entry
service's file that judged no flow. Its CWEs are read as
`score_sarif.py` reads them, and a result SARIF marks as no finding (kind `pass`, `notApplicable`
or `informational`, a suppressed result, a baseline result the scan no longer finds) is not read. Artifact URIs may be relative to the service graph's folder, to its
`applications/` directory, or absolute; scan one graph per SARIF. [SCORING.md](SCORING.md) has every
rule.

## 5. Verify the files

Every published file is listed with its SHA-256. From the `Benchmarks/` directory:

```bash
sha256sum -c SHASUMS256.txt
```

For an archived release, check the zip against `archive/SHASUMS256.txt`, unzip it, and run the
same check inside the release folder it holds:

```bash
cd archive && sha256sum -c SHASUMS256.txt --ignore-missing
unzip 2026.11.19.zip -d /some/where && cd /some/where/2026.11.19 && sha256sum -c SHASUMS256.txt
```

## FAQ

**Why is the split exactly 50 / 50 vulnerable and safe?**
So a tool cannot game the score by flagging everything. Under Youden's J, a flag-everything tool has
a 100% true-positive rate and a 100% false-positive rate, which nets to zero. The applications are
not 50 / 50: most of the code in a real project is safe, and so it is there.

**Which generation should I score?**
All of them, each on its own. The modern folder shows how a tool handles current releases; the
legacy and long-term-support folders show whether it still recognizes the same weaknesses written
against the older APIs that much deployed code uses. Report the folders side by side rather than
pooled.

**My dependency scanner reports vulnerable packages in the legacy folders. Is that a defect?**
No. The legacy and long-term-support folders use the releases of their own lines, and some of those
lines carry published advisories, as such code does in the field. The answer keys label the code's
weaknesses only; dependency advisories are not part of the ground truth.

**Why is the release curated rather than the whole corpus?**
Twenty cases per side for each framework and class is enough to score a language or a class
closely, and each release is a fresh draw, so a tool cannot be tuned to the files.

**Where are the earlier releases?**
Under [`archive/`](archive/), one zip per release (`archive/<version>.zip`), kept unchanged and
listed with its SHA-256 in `archive/SHASUMS256.txt`. Each zip holds that release's folders and its
own `SHASUMS256.txt`.

**Does it test whether my tool understands a broken safeguard?**
No. In this release a vulnerable case has no safeguard and a safe case has one that works. See the
README's [What this release does not contain](README.md#what-this-release-does-not-contain).

**Can I train a model on the corpus?**
As with any benchmark, do not train on the exact corpus you then report a score against.

**My tool does not emit CWE identifiers. Can I still score?**
Yes, for the standalone cases: `--match-mode filename` counts any finding on a vulnerable file. It
rewards over-flagging, so treat those numbers as a floor, not a like-for-like comparison with
CWE-aware runs.

**Are labels hidden in the filenames?**
No. File IDs are shuffled and carry no class or label information. The CSV answer keys are the only
source of labels.

**I scored against 2026.07.22. Is that still valid?**
No. That release is withdrawn. See the README's
[Corrections and ground-truth disputes](README.md#corrections-and-ground-truth-disputes) section.

**I think a label is wrong. How do I report it?**
Open a ground-truth challenge that names the affected case, its published label, and the semantic
basis for disputing it. A published answer key is never silently replaced.

**Which Python do I need for the scorers?**
Python 3; both scorers are tested on Python 3.12. They use only the standard library and have no
dependencies.

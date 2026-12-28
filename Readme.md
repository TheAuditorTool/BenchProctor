# BenchProctor

**Ground truth for SAST.** An open benchmark with machine-readable ground truth and deterministic
SARIF scorers, for measuring how accurately a static analysis tool identifies true vulnerabilities
in benchmark code and how often it flags safe code.

**[benchproctor.com](https://benchproctor.com)** · [blog](https://blog.benchproctor.com) · Apache-2.0

> ## Release status
>
> **Release 2026.12.27 uses BenchProctor scorers 3.1.0.** See the
> [changelog](Changelog.md) and [scoring rules](Scoring.md).
>
> - **34,370 standalone cases** in 11 languages across 21 framework targets, exactly 17,185
>   vulnerable and 17,185 safe.
> - **416 multi-service applications** in five languages, each with one directed service hop, holding 5,990 labeled flows.
>
> New in 2026.12.27: scorers 3.1.0, which add identification recall for the applications and read all the
> findings on a standalone case together for naming precision; corrections to 2026.12.23, each with the
> cases it affected; the names a case invents are drawn so that both sides of a class hold the class's
> words as often; and no case repeats a case of 2026.12.23.
> Every framework is drawn in its **API generations**, each in its own folder. See
> [Changelog.md](Changelog.md).
>
> It is published as plain files in `Benchmarks/`, so every case and answer key can be read here
> without unpacking anything. Earlier releases are kept under [`archive/`](archive/), one zip per
> release.
>
> Releases are curated. Each release is a fresh draw: easy and medium difficulty only, on a fixed
> list of frameworks and weakness classes. The larger corpus it is
> drawn from is not published. See [What this release does not contain](#what-this-release-does-not-contain).
>
> **Release 2026.07.22 is withdrawn.** An audit found label and realism defects in families it
> was built from. Do not report scores against it. See
> [Corrections and ground-truth disputes](#corrections-and-ground-truth-disputes).

A SAST tool is only as trustworthy as its measured performance, and measuring that performance
requires ground truth. BenchProctor provides cases labeled `vulnerable` or `safe`, so you can score
compatible SARIF 2.1.0 output and calculate its true-positive rate, false-positive rate, and
Youden's J.

## Quick start

Use Python 3.8 or later. Both scorers use only the standard library. Keep
`scripts/shared/` beside `scripts/score_standalone.py` and `scripts/score_apps.py`.
Run the commands below from the repository root.

```bash
# 1. clone this repository; the current release is in Benchmarks/

# 2. scan one framework generation's testcode and export SARIF 2.1.0
your-tool scan Benchmarks/standalone/java/spring/testcode --format sarif -o results.sarif

# 3. score against its answer key (standard-library Python, zero dependencies)
python scripts/score_standalone.py results.sarif \
  Benchmarks/standalone/java/spring/expectedresults-2026.12.27.csv

# 4. read category-averaged and flat-aggregate TPR, FPR, and Youden's J
```

Scan `spring`, `spring-lts` and `spring-legacy` separately. For each generation, pass every
SARIF file from one scan together with that folder's answer key. Case numbers and relative
paths repeat across folders. Keep the scan root, source hashes and list of analyzed files.

By default a finding must name the case's CWE family. A finding in a shared helper can reach
the case through a code flow or a related location. Naming precision measures how specifically
the tool identified the true positives. For tools that emit no CWE, use `--match-mode filename`
and report these scores separately. Use `scripts/score_standalone.py` for every standalone
folder and `scripts/score_apps.py` for [applications](#applications).
[Scoring.md](Scoring.md) lists the scoring rules and CWE families.

## Why another benchmark

Many existing public SAST benchmarks exhibit one or more of these structural limitations:

- **Fixed and unchanging cases.** A static set of human-written cases can encourage
  benchmark-specific tuning over time, making results less indicative of generalization to unseen
  code.
- **Labels encoded in filenames.** When a test lives at
  `sqli/Test01729_true_positive.java`, a scanner can score well by matching the path rather than
  analyzing the code.
- **Limited structural coverage.** Many suites focus on one language and single-file findings,
  without testing a flow that crosses a service boundary.
- **One framework release.** Code in the field spans several releases of each framework and
  runtime, and an analyzer that only knows the newest APIs misses the older ones.

BenchProctor reduces exact-case memorization and label leakage by construction, covers 11
languages in more than one generation each, and adds multi-service applications whose flows cross
a process boundary.

## What's in this release

| | |
|---|---|
| **Release** | `2026.12.27` |
| **Standalone cases** | 34,370: 17,185 vulnerable and 17,185 safe |
| **Languages** | 11: Java, Python, Go, Rust, TypeScript, JavaScript, PHP, Ruby, Bash, C, C++ |
| **Framework targets** | 21 (see the table below) |
| **API generations** | 46 folders over the 21 targets: 21 legacy, 4 long-term support, 21 modern (see [Generations](#generations)) |
| **Weakness classes** | 33, mapped to 33 distinct CWE IDs |
| **Sampling** | 35 vulnerable + 35 safe cases for every framework and class pair, split across the framework's generations: 491 pairs |
| **Applications** | 416 two-service applications over 6 service graphs, in TypeScript, JavaScript, Python, Java and C++, each written in one generation of both services |
| **Application flows** | 5,990 labeled flows: 1,659 vulnerable and 4,331 safe |
| **Difficulty** | easy and medium |

Every framework and class pair is balanced exactly, and so is every generation folder. Under
Youden's J, a flag-everything tool scores 0 because its true-positive and false-positive rates are
both 100%. Some cases use shared runtime or companion files required by their language or
framework; these files are not scored separately.

### What this release does not contain

This is a curated release, and it is deliberately narrow. It does not contain:

- **Subtly broken safeguards.** The checks that do not hold in this release fail in ways a reviewer can
  see: a pattern left open at one end, a filter that misses a form of the attack, a cap that comes too
  late. Broken safeguards that need deep reasoning are not here.
- **The deepest propagation patterns.** Flows use direct and medium-depth propagation only.
- **Frameworks, weakness classes and application shapes beyond the lists on this page.**

Read a score on this release as a floor check on broadly known classes, not as a full assessment.

### How it's built

- **Combinatorial, not hand-written.** Each class models security-relevant behavior using the
  applicable components of four axes: where untrusted input enters (**source**), how it travels
  (**propagator**), what would neutralize it (**sanitizer or safeguard**), and the dangerous
  operation it reaches (**sink**). A safe case applies an effective safeguard. A vulnerable case has
  none, one that can be bypassed, or an effective one on another value of the request. In the classes
  whose check can be bypassed these are 29.1%, 34.3% and 36.6% of the vulnerable cases; where no
  check of a class can be half right, the check guards another value (70.9%) or there is none
  (29.1%); where the safe version of a class is another API, the vulnerable cases have none. Over
  all classes, 54.0% of the vulnerable cases carry a check.
  Each class has as many safe cases as vulnerable ones, and each safe case shares its source, path and sink
  with a vulnerable one. Every emitted case is constrained to a valid, analyzable path using real language
  and framework APIs.
- **Synthetic by design.** The corpus intentionally isolates scoring-relevant security properties.
  Individual cases use real APIs but are not intended to represent complete production features.
- **Anti-leakage by construction.** Emitted files carry no comments beyond a one-line license header
  (`SPDX-License-Identifier: Apache-2.0`), no CWE tags and no category names. The names the generator
  invents (variables, parameters, helpers, constants, types) come from one pool of neutral words for
  vulnerable and safe cases alike, both sides of a class holding its words as often, and the release is
  refused when a name stands on one side of a class only. The calls a safeguard is made of remain what they are: a parameterized query looks like one. File
  IDs are shuffled, so filenames do not encode a case's class or label. The CSV answer keys are the only
  published source of labels.
- **Several sink forms per class.** Each class ends in at least three distinct sink statements
  per side (for SQL injection, a prepared statement built by concatenation and an ORM raw query
  beside the plain query), with no form above 60% of a folder's side and none above 35% of a
  language's side. A class a language cannot write in three honest forms is left out of that
  language rather than padded: XML external entity in JavaScript and TypeScript, weak cipher in
  Bash.
- **Generations.** A class is written in each generation of its framework the way that line
  writes it: its framework release, language level and library APIs, including the deprecated
  APIs an older line still uses. The labels and controls are the same in every generation.
- **Exact, vetted dependencies.** Every dependency manifest pins exact versions, the Node
  services ship a `package-lock.json`, the Python services a hashed lock, the PHP and Ruby
  folders a `composer.lock` or `Gemfile.lock`, the Rust and Go folders their `Cargo.lock` and
  `go.sum`, and every container image is pinned by tag and digest. Versions are the newest
  stable release of their line published on or before 2026-10-22; a later release is taken only
  where it fixes a published advisory. The legacy and long-term-support generations keep their
  line's own releases, so a dependency scanner reports the advisories open in those lines: they
  are part of what such code looks like in the field, and they are not part of the ground truth.
- **Seed rotation.** Each release is drawn with its own seed. A new release keeps the same
  languages, frameworks, classes and difficulty, and emits different combinations and
  identifiers. This limits the usefulness of exact-file and filename memorization and is designed
  to support cross-release score comparability. Structural generalization across releases remains
  possible and is expected.

## Languages & frameworks

| Language | Framework targets | Targets | Classes per target | Cases |
|---|---|---:|---:|---:|
| Java | Spring, Jakarta EE | 2 | 24 | 3,360 |
| Python | Flask, Django, FastAPI | 3 | 24 | 5,040 |
| Go | Gin, net/http | 2 | 21 | 2,940 |
| Rust | Actix-web, Axum | 2 | 21 | 2,940 |
| TypeScript | NestJS, Express | 2 | 23 | 3,220 |
| JavaScript | Express, Koa | 2 | 23 | 3,220 |
| PHP | Laravel, Symfony | 2 | 24 | 3,360 |
| Ruby | Rails, Sinatra | 2 | 23 | 3,220 |
| C++ | cpp-httplib, standalone | 2 | 30 | 4,200 |
| C | standalone | 1 | 26 | 1,820 |
| Bash | standalone | 1 | 15 | 1,050 |
| **Total** |  | **21** | **33 in union** | **34,370** |

A framework target carries the classes that occur in its language. C and C++ include memory-safety
classes; the managed languages do not.

### Generations

Each framework target is drawn in each of its API generations, and each generation is its own
folder with its own answer key, build files and dependency pins: `<framework>` is the modern line,
`<framework>-lts` the long-term-support line where the project has one, and `<framework>-legacy`
an older line that is still widely deployed. A target's depth is split across its generations (18
and 17 per side over two, 12, 12 and 11 over three), and each generation is drawn separately, so
the folders hold different cases.

| Target | Legacy | Long-term support | Modern |
|---|---|---|---|
| Java Spring | Spring Boot 2.7, Java 11, `javax.*` | Spring Boot 3.5, Java 21 | Spring Boot 4.1, Java 25 |
| Java Jakarta EE | Java EE 8 (JAX-RS 2.1, Servlet 4, Jersey 2), Java 11 | Jakarta EE 10, Java 21 | Jakarta EE 11, Java 25 |
| Python Django | Django 4.2 | Django 5.2 LTS | Django 6.1 |
| Python Flask | Flask 2.3, Werkzeug 2.3 | | Flask 3.1 |
| Python FastAPI | FastAPI 0.99 with pydantic 1 | | FastAPI 0.161 with pydantic 2 |
| PHP Symfony | Symfony 5.4 | Symfony 7.4 LTS | Symfony 8.1 |
| PHP Laravel | Laravel 10, PHP 8.1 | | Laravel 13, PHP 8.5 |
| Ruby Rails | Rails 7.1, Ruby 3.2 | | Rails 8.1, Ruby 4.0 |
| Ruby Sinatra | Sinatra 3, Rack 2 | | Sinatra 4, Rack 3 |
| JavaScript Express | Express 4, Node 20 | | Express 5, Node 24 |
| JavaScript Koa | Koa 2 | | Koa 3 |
| TypeScript Express | Express 4, TypeScript 5 | | Express 5, TypeScript 7 |
| TypeScript NestJS | NestJS 10 on Express 4 | | NestJS 12 |
| Go Gin, net/http | a `go 1.20` module: `io/ioutil`, `interface{}`, seeded `math/rand` | | Go 1.27: `any`, `math/rand/v2`, the standard library's pbkdf2 and sha3 |
| Rust Actix-web, Axum | edition 2021, rand 0.8, RustCrypto 0.10 | | edition 2024, rand 0.10, RustCrypto 0.11 |
| C | C99 | | C17 |
| C++ | C++14, POSIX file calls in place of `std::filesystem` | | C++20 |
| Bash | bash 3.2 idioms (backquotes, `case` globs, `expr`) | | bash 5 |

Each language folder's README lists the line of every folder it holds.

### C and C++ prerequisites

"Standalone" means one file per case, not free of dependencies. The C and C++ standard libraries
have no SQL, HTTP, LDAP, XML or cryptography API, so some cases call a library through its own
headers: 685 of the 1,820 C cases and 1,487 of the 4,200 C++ cases include OpenLDAP, OpenSSL, SQLite,
libcurl, libpq, libxcrypt or libxml2 (and zlib in C). A tool that compiles these cases, or resolves
their `#include` lines, needs those libraries' development headers:

- Fedora / RHEL: `dnf install openldap-devel openssl-devel sqlite-devel libcurl-devel libpq-devel libxcrypt-devel libxml2-devel zlib-devel`
- Debian / Ubuntu: `apt install libldap-dev libssl-dev libsqlite3-dev libcurl4-openssl-dev libpq-dev libcrypt-dev libxml2-dev zlib1g-dev`

A tool that takes compiler frontend arguments instead of the driver line of `compile_commands.json` can
read them from `clang -### <driver line>`.

Each standalone language folder's `Readme.md` and `benchproctor-manifest.json` list exactly which
libraries its cases include, with the file count of each; the Bash folder's lists the tools its
scripts run. No label depends on a header version.

## Weakness classes

| Class | CWE | Class | CWE |
|---|---|---|---|
| SQL injection | CWE-89 | Server-side request forgery | CWE-918 |
| OS command injection | CWE-78 | Code injection | CWE-94 |
| Path traversal | CWE-22 | Deserialization of untrusted data | CWE-502 |
| Cross-site scripting | CWE-79 | XML external entity | CWE-611 |
| LDAP injection | CWE-90 | Open redirect | CWE-601 |
| XPath injection | CWE-643 | Integer overflow | CWE-190 |
| Weak cipher | CWE-327 | NULL pointer dereference | CWE-476 |
| Weak hash | CWE-328 | Stack-based buffer overflow | CWE-121 |
| Weak random | CWE-330 | Heap-based buffer overflow | CWE-122 |
| Cookie without the secure attribute | CWE-614 | Buffer over-read | CWE-126 |
| Trust boundary violation | CWE-501 | Use after free | CWE-416 |
| Log injection | CWE-117 | Double free (C, C++) | CWE-415 |
| CSV injection | CWE-1236 | Memory leak (C, C++) | CWE-401 |
| Insecure direct object reference | CWE-639 | Use of uninitialized variable (C, C++) | CWE-457 |
| Disabled TLS certificate verification | CWE-295 | Unverified signature | CWE-347 |
| Weak password hashing | CWE-916 | Format string (C, C++) | CWE-134 |
| Divide by zero (C, C++) | CWE-369 | | |

## Applications

An application is a small project made of two services that call each other over HTTP, each with
its own container file. One primary flow starts at the entry service and ends at a sink in the
backend service. Further single-file flows, vulnerable and safe, and plain safe modules sit
around it, all of them labeled, so a tool has to tell the flows that matter from the code that
surrounds them. Each application also carries a `docker-compose.yml`. Each application is written
in one generation of both its services, and each graph's applications are split between the
legacy and the modern generation; an application's build files and container images name the
releases it targets.

| Service graph | Applications | Flows | Vulnerable | Safe |
|---|---:|---:|---:|---:|
| Express (TypeScript) to Flask | 64 | 919 | 253 | 666 |
| NestJS to Spring | 64 | 922 | 257 | 665 |
| Express (JavaScript) to Django | 64 | 920 | 254 | 666 |
| Express (TypeScript) to cpp-httplib | 96 | 1,387 | 383 | 1,004 |
| FastAPI to Spring | 64 | 920 | 255 | 665 |
| Jakarta EE to NestJS | 64 | 922 | 257 | 665 |
| **Total** | **416** | **5,990** | **1,659** | **4,331** |

Applications are built around six classes (SQL injection, cross-site scripting, OS command
injection, server-side request forgery, path traversal, deserialization) and two two-stage chains
(an unauthenticated entry leading to cross-site scripting, and an unvalidated URL leading to
server-side request forgery, whose entry service checks the destination against an allowlist when
the chain is blocked). The C++ graph carries six of the eight (no deserialization application,
no unvalidated-URL chain) and six memory-safety classes planted in its C++ service: stack and heap
buffer overflow, buffer over-read, double free, memory leak and use of an uninitialized
variable. In half of the applications the chain completes; in the
other half a control on the path holds.

```bash
your-tool scan Benchmarks/applications/nestjs-spring/applications --format sarif -o results.sarif
python scripts/score_apps.py \
  --flows  Benchmarks/applications/nestjs-spring/expectedresults-2026.12.27.csv \
  --chains Benchmarks/applications/nestjs-spring/expectedresults-chains-2026.12.27.csv \
  --tool-sarif results.sarif
```

`score_apps.py` reports three separate measures. **J1** measures detection across all
declared flows. A finding must identify a weakness family or direct parent in the graph
and reach the sink statement directly or through a trace from shared code. **A2** measures
CWE identification on true positives. **S3** measures directed service hops and entry
claims on completed chains. An application with J1 below 0.5 contributes zero to S3 and
planted-CWE recall. A2 averages over the flows a tool found, and false claims on blocked
chains or controlled entries can leave S3 unchanged. Report identification recall, chain J,
chain precision, front-door J, naming precision and planted-CWE recall alongside the three
scores. The text report prints the flows found and named, naming precision, chain J and
front-door J on the same line.

In this draw, a rule using only the language and sink call scored at or below zero
on every application class. See [Changelog.md](Changelog.md) for the measurements
and [Scoring.md](Scoring.md) for the scoring rules.

## Scoring

Every standalone case carries a ground-truth label (`vulnerable` or `safe`) in a CSV answer key.
After a tool runs, scoring computes a confusion matrix and one subtraction:

```
                detected   ignored
 vulnerable        TP         FN
 safe              FP         TN

 TPR  = TP / (TP + FN)     detection rate
 FPR  = FP / (FP + TN)     false-alarm rate
 J    = TPR - FPR          Youden's J  (the score)
```

| Score | Meaning |
|------:|---------|
| +100% | Perfect: catches everything, zero false alarms |
| 0% | No measured discrimination: TPR equals FPR; flag-everything and flag-nothing both land here |
| -100% | Inverted: flags safe code, misses real bugs |

The **category-averaged** headline score weights each class equally. The **flat aggregate**
pools all cases. On this draw the two scores agree because each class in a given folder has
the same number of cases per side. A single changed verdict moves a class score by about
six percentage points for 17 or 18 cases per side, or eight to nine points for 11 or 12.

Use `--categories sqli,xss` to score those two classes in Spring, or
`--skip-categories sqli,xss` to exclude them. Report the scope with the score.
Both scorers read SARIF 2.1.0. Use `--json` for a schema 3 report with scorer identity,
input hashes and evidence. Rescore every tool in a comparison with the same scorer
version and verify that the reported `scorer.sha256` matches the published digest for
that command in [Changelog.md](Changelog.md).

The answer key's fifth column names each case's **mount form**: how the case is wired into its
folder's router (`express.router_module`, `spring.request_mapping_alias`, `django.re_path`,
`rails.scope_block`, `axum.nested_router`, and so on). Every web framework wires its cases four to
eight ways; the C, C++ and Bash standalone cases are CGI programs mounted outside the bundle, and
their column reads `fixed`. Where the selected cases use multiple forms,
`scripts/score_standalone.py` prints detection and false-positive rates for each form.
If rates vary, compare the class mix and scan coverage across forms.

## How the labels are verified

The release checks cover each language and generation.

- **Java:** every standalone file compiled with `javac`, one run per framework and generation at
  that generation's Java release (11, 21 or 25).
- **Python:** every standalone file parsed, and every case checked for undefined names.
- **Go:** `go build` and `go vet` over each generation's module.
- **Rust:** `cargo check` over each generation's crate, against its locked dependencies.
- **TypeScript:** `tsc` in strict mode over every TypeScript source file, standalone and
  applications, with TypeScript 5.9 for the legacy generation and 7.0 for the modern one.
- **JavaScript, PHP, Ruby, C, C++, Bash:** every file, standalone and applications,
  syntax-checked with `node --check`, `php -l`, `ruby -c`, `gcc`, `g++` and `bash -n`, the C and
  C++ files at their generation's standard (C99 or C17, C++14 or C++20). The C and C++ files were
  checked with their libraries' development headers installed (see
  [C and C++ prerequisites](#c-and-c-prerequisites)).
- **Routes:** every JavaScript and TypeScript folder's routers were loaded with every package
  stubbed, proving that each case is mounted exactly once on its own route.
- **Applications, whole projects:** on every service graph, 24 applications (at least one of every
  application type and an even sample of the rest, 144 in all), built the way the project builds:
  each service's own `Makefile` for C++, `mvn compile` for Java, a byte-compile of the Python
  modules and `node --check` of the JavaScript. The Java services of a further sample of
  applications were compiled together, application by application.

On top of that, a suite of deterministic gates runs with no AI and no LLM-as-judge: each
`vulnerable` case must carry a real source-to-sink flow, each `safe` case must neutralize the flow
for its sink, the recorded sink line must match the scored operation, and dozens of further structural
and idiom checks must hold. For the applications, further gates check that each service graph
matches the services on disk and that every vulnerable flow's scored line holds a statement.

The scoring check runs the release's scorers in `scripts/` against the published answer keys
and a perfect answer. The expected result is +100% for each standalone folder and
`(1, 1, 1)` for each application graph.

The applications were also run. On every service graph and in both generations, applications were
built from their own Dockerfiles, started with their own `docker-compose.yml`, and sent one request
at the entry service carrying a marker in every input the entry reads. A run counts only when the
marker shows up at the far end of the chain: in the backend service's own log; when the scored sink
is a database query, in the database's own statement log; or in what the backend itself sends,
read from inside its network namespace: its own answer (a page its sink rendered, a redirect), a
name it looks up, or a connection it opens. The request that delivered the marker, and an error
page, never count. The applications tried first are those whose primary flow carries the request to
the backend unchanged, and one that does not build or start, or whose entry refuses or fails the
request, fails its graph at once. All twelve graph and generation pairs passed.

The benchmark folders contain test code, support files, answer keys, manifests, checksums and
documentation. The scorers and their shared modules are in `scripts/`. Internal per-case proof
metadata and the perfect-score oracle SARIF used for self-verification are deliberately
**not** published. The CSVs are the sole published source of labels; test files contain no proof markers or label metadata from which those
labels can be inferred.

## Layout and integrity

The current release is published as plain files under `Benchmarks/`: one folder per language under
`Benchmarks/standalone/` and one for the applications under `Benchmarks/applications/`, 48,593
files in all (215.8 MiB), every folder release 2026.12.27. The checksum list at
`Benchmarks/SHASUMS256.txt` covers the other 48,592 files under `Benchmarks/`. Run
`sha256sum -c SHASUMS256.txt` from that directory before modifying the files.

Each standalone language folder holds one folder per framework and generation, each with a
`testcode/` directory and its `expectedresults-<version>.csv` answer key, plus a
`benchproctor-manifest.json` (version, per-folder counts, generation and line, SHA-256 checksums of
the answer keys, and the libraries the C and C++ cases include) and a `Readme.md`.
Each folder also carries its language's dependency manifest for that generation,
derived from what its cases import and pinned to exact versions: `pom.xml` (Java), `go.mod` and
`go.sum` (Go), `Cargo.toml` and `Cargo.lock` (Rust), `requirements.txt` (Python), `package.json`
(JavaScript, TypeScript), `composer.json` and `composer.lock` (PHP) or a `Gemfile` and
`Gemfile.lock` (Ruby), so a tool that resolves types can install exactly the packages the cases
use. The PHP and Ruby folders also carry their framework's routing and its configuration for
direct API calls (Laravel's CSRF exemption, Rails' forgery protection, Symfony's route files,
Sinatra's `config.ru`), so each case answers a request on its route. The applications folder holds one directory
per service graph with its `applications/` and its two answer-key CSVs; every
service carries its own Dockerfile and dependency manifest, and its lockfile where its language
has one.

Earlier releases are kept under [`archive/`](archive/) as one zip per release:
`archive/<version>.zip` holds a `<version>/` folder with that release's files and its own
`SHASUMS256.txt`, and `archive/SHASUMS256.txt` lists the SHA-256 of every zip. The zips are
written byte for byte reproducibly, so the same files always give the same zip.

## Corrections and ground-truth disputes

Ground-truth defects are possible and must be handled in the open.

A ground-truth challenge should identify the affected case, its published label, and the semantic
basis for disputing that label. Report a wrong label as an issue on this repository;
[Contributing.md](Contributing.md) says what a report needs and how a confirmed one is credited in
[Credits.md](Credits.md). Confirmed defects are traced to and corrected in the generator or
template wherever possible, and every affected family is regenerated.

A published release is never silently replaced. A correction ships as a new release whose
changelog identifies the affected families, the cause and the correction, and the direction of any
label change.

### Withdrawal of release 2026.07.22

Release 2026.07.22 (2,938,418 cases) is withdrawn as a whole, and its bundles are no longer
distributed: they were removed from this repository together with its history. An audit before this
release found the following in families it was built from:

- **A wrong `safe` label on 314 cases.** Some safe SQL injection cases guarded the value with a
  character allowlist and then placed it unquoted in the statement. An allowlist of identifier
  characters does not protect an unquoted value: the input `id` turns `WHERE id = id` into a
  condition that matches every row. A scan of every file in the withdrawn bundles found 314 such
  cases, all in the SQL injection class: 116 in Java and 198 in Python, and none in the other
  nine languages. By size: `quicktest` 58, `normal` 87, `enterprise` 169. Direction of the
  change: `safe` cases that should have been `vulnerable`. The value is now quoted.
- **Safe cases whose dangerous line could never run.** A value was wrapped in fixed text and then
  checked as a whole, so the check rejected every input. The label was right and the case tested
  nothing. This release leaves those propagation forms out.
- **Entry points that cannot occur.** Some request handlers in Java, Rust and Ruby read
  command-line input. No label was wrong, but the flow could not happen in a deployed service.
- **Unidiomatic Java.** Unused imports, a persistence factory built on every request, and
  repository types declared inside a handler. No label was affected.

Only the first item changed a label. Scores reported against 2026.07.22 should not be compared
with scores on any later release.

## Releases

Release 2026.12.27 is the current release, in `Benchmarks/`; earlier releases are under
[`archive/`](archive/). The scorers in `scripts/` use only the Python standard library: clone the repository, point a scorer at a corpus and your SARIF, and read the resulting
metrics. The release history is in [Changelog.md](Changelog.md), and a step-by-step guide is in
[Usage.md](Usage.md).

## License

Apache License 2.0, see [LICENSE](LICENSE). Created and maintained by Code Reality Labs (https://coderealitylabs.com).

# Using BenchProctor

The operational guide: how to pick the cases you want, run a scanner against them, and read the
score. For what the release is and why it is built the way it is, see [Readme.md](Readme.md); for
the release history, see [Changelog.md](Changelog.md).

Release `2026.12.27` contains 34,370 standalone cases in 11 languages and 416 multi-service
applications. The files are in `Benchmarks/`. Earlier releases are under
[`archive/`](archive/), one zip per release.

Use Python 3.8 or later for BenchProctor scorers 3.1.0. Keep `scripts/shared/` beside
`scripts/score_standalone.py` and `scripts/score_apps.py`. Run both commands from the
repository root. If you consume `--json`, update your parser for schema 3. For comparisons,
rescore every tool with the same scorer version and record `scorer.sha256` from the report.
See [Scoring.md](Scoring.md) for the scoring rules and report fields.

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
Readme's [Generations](Readme.md#generations) table lists every line, and each language folder's
`Readme.md` lists the folders it holds.

## 2. What is inside a standalone language folder

The CSV answer keys supply the labels for scoring. Case files carry a one-line
license header and omit CWE tags and label-bearing identifiers.

```
Benchmarks/standalone/<language>/
  benchproctor-manifest.json         version, per-folder counts, generation and line, checksums, C/C++ libraries
  Readme.md                          folder-local notes, including what each generation folder targets
  <framework>[-legacy|-lts]/
    testcode/                        the cases you scan
    expectedresults-2026.12.27.csv   the answer key for this folder
```

Each answer-key row is `test name, category, real vulnerability, CWE, mount form`. The fifth
column says how the case is wired into its folder's router, in the ways that framework's real code
does it: in Express, an inline `require`, a top-level or destructured `require`, a sub-router
module (`router_1.js` and so on beside the cases) or a route table; in Spring, a class prefix or
a mapping alias; in Django, `re_path` or an included module; and so on for every web framework.
The C, C++ and Bash standalone cases are CGI programs mounted outside the bundle, and read
`fixed`. When the selected cases use multiple mount forms, compare per-form detection
and false-positive rates alongside class mix and scan coverage.

Every framework folder except C, C++ and Bash also carries its language's dependency manifest next
to `testcode/`, listing the packages its cases import at exact versions of that generation's line:
`pom.xml`, `go.mod` and `go.sum`, `Cargo.toml` and `Cargo.lock`, `requirements.txt`,
`package.json`, `composer.json` and `composer.lock`, or a `Gemfile` and `Gemfile.lock`. Install
from it when your tool resolves types or you want to run a case. Some frameworks carry other build
files their toolchain needs, such as `tsconfig.json`, or their routing and configuration (Laravel's
`bootstrap/app.php`, Symfony's `config/routes/`, Sinatra's `config.ru`). None of them hold labels.

Compiling some C and C++ cases needs a library's development headers (OpenLDAP, OpenSSL,
SQLite, libcurl, libpq, libxcrypt, libxml2, and zlib in C), because the standard libraries have no
SQL, HTTP, LDAP, XML or cryptography API. See
[C and C++ prerequisites](Readme.md#c-and-c-prerequisites) for the install commands.

C and C++ compilation databases set `directory` to `.`. Some tools interpret it
relative to their launch folder and silently skip files. Verify the published
checksums first. Then run `python scripts/absolute_compile_commands.py Benchmarks`
from the repository root in a working copy. This changes the database bytes.
Run it again if you move the copy and confirm the tool analyzed every listed unit.

## 3. Run and score a standalone folder

```bash
# scan one folder's testcode and export SARIF 2.1.0
your-tool scan Benchmarks/standalone/java/spring/testcode --format sarif -o results.sarif

# score against that folder's answer key, from the repository root
python scripts/score_standalone.py results.sarif \
  Benchmarks/standalone/java/spring/expectedresults-2026.12.27.csv
```

In a container, mount the generation folder at `/src` and scan `/src/testcode/`.
Preserve `testcode/` in absolute paths.

Score each generation against its own answer key. Case numbers and relative paths
repeat between suites. Save the scan root, key, source hashes and list of analyzed
files. Pass every SARIF file from one scan together or supply their directory.
Check that all expected files were analyzed and all reports are present, even for
an empty result. If findings reach no case, verify coverage before using
`--accept-no-case-findings`. An input refusal exits with status 2. With `--json`,
read `refused.code` and `refused.message` from stderr.

By default a finding must identify the case's CWE or a narrower form. The scorer
reads rule IDs, result and rule properties, tags such as `external/cwe/cwe-089` and
the CWE taxonomy. A finding in shared code can reach a case through a code flow
or a related location. See [Scoring.md](Scoring.md) for attribution rules. If your
tool emits no CWE, `--match-mode filename` counts flags by file alone.

For example, use `--categories sqli,xss` to score only those two classes in Spring,
or `--skip-categories sqli,xss` to exclude them. Report the scope with the score.

### Reading the output

The report shows the confusion matrix, rates and naming precision.

- `TPR` (true-positive rate): the share of vulnerable cases your tool flagged.
- `FPR` (false-positive rate): the share of safe cases your tool flagged.
- `J` (Youden's J = TPR - FPR): the headline score.
- Naming precision averages over true positives. A case on which your findings together
  name `k` benchmark classes earns `1/k`. Filename mode omits this measure.

**Category-averaged J** weights each class equally. **Flat J** pools all cases.
They agree on this draw because every class within a folder has the same number
of cases per side. A perfect result scores `J = +100%`.
A flag-everything or flag-nothing tool scores `0%`, because its TPR and FPR are equal. A tool that
flags safe code and misses real bugs scores below zero.

A framework's 35 vulnerable and 35 safe cases per class are split across its generations: 18 and
17 per folder over two generations, 12, 12 and 11 over three. One case moves one class in one
folder by about six points (about nine with 11 or 12 per side), and the folder's headline score by
well under one point.

### Running a case

A scan needs none of this. A standalone case that you run, rather than scan, reads its keys and addresses
from the environment and refuses or stops without them. They stand on vulnerable and safe cases alike.

| Variable | What it holds | Languages |
|---|---|---|
| `DATA_ENC_KEY` (Rust `DATA_ENCRYPTION_KEY`, C++ `APP_ENC_KEY`) | A data key: 32 random bytes as Base64 text; Rust reads them in hex | all but Bash |
| `TOKEN_ISSUER_PUBLIC_KEY` | The token issuer's RSA public key, in Base64 | Java |
| `TOKEN_SIGNING_KEY`, `JWT_SIGNING_KEY`, `INVITE_SIGNING_KEY`, `PAYLOAD_SIGNING_KEY`, each also with `_PREVIOUS` | A shared secret that signs tokens or payloads | per case |
| `DIGEST_KEY` | The key of a keyed hash | Python, Java, Go, Rust, JavaScript, TypeScript, PHP, Ruby |
| `LDAP_URL`, `LDAP_BIND_DN` | The directory and the account that binds to it | all but Go and Bash; all but Bash |
| `DATABASE_URL`, `DATABASE_PATH`, `REDIS_URL` | The store a case reads or writes | per case |

| File | What it holds |
|---|---|
| `/run/secrets/ldap_bind_password` | The password of `LDAP_BIND_DN` |
| `/run/secrets/password_pepper` | The pepper of a password hash (Go reads `PASSWORD_PEPPER`) |
| `/etc/app/keys/issuer.pub` | The token issuer's public key, in PEM |
| `/etc/app/tls/ca.pem`, `/etc/app/tls/certs/` | The authority a TLS client trusts |
| `/var/app/data/users.xml` | The document the XPath cases query (`/var/data/users.xml` in Bash) |

## 4. The applications

```
Benchmarks/applications/
  benchproctor-manifest.json                version, counts, SHA-256 checksums
  Readme.md                                 folder-local notes
  <service-graph>/
    applications/<application>/             one project: docker-compose.yml and services/<service>/
    expectedresults-2026.12.27.csv          one row per labeled flow and one per declared front door
    expectedresults-chains-2026.12.27.csv   the service graph and whether the chain completes
```

Each application is written in one generation of both its services, legacy or modern, and each
graph holds both; a service's dependency manifest, lockfile and Dockerfile name the releases it
targets. Scan a service graph's `applications/` directory as one tree, then score it:

```bash
your-tool scan Benchmarks/applications/nestjs-spring/applications --format sarif -o results.sarif
python scripts/score_apps.py \
  --flows  Benchmarks/applications/nestjs-spring/expectedresults-2026.12.27.csv \
  --chains Benchmarks/applications/nestjs-spring/expectedresults-chains-2026.12.27.csv \
  --tool-sarif results.sarif
```

In a container, mount the graph at `/src` and scan `/src/applications/`.
Keep `applications/<app>/` in absolute paths and preserve the spelling of source
paths. Relative paths must identify one file in the graph. Different graphs can
reuse the same path and line with opposite labels. Save the graph path, both keys,
source hashes and the list of analyzed files. Include every SARIF file from the
scan and keep any build-generated files available for scoring.

The scorer reports three separate measures.

- **J1** measures detection across all declared flows. A finding must name a CWE
  family or direct parent in this graph and reach the sink statement between
  `line` and `line_end`, inclusive. A finding in a shared file can qualify through
  a code-flow step at the sink. Each flow counts once. An eligible finding on a
  benign flow counts as a false positive.
- **A2** measures CWE identification on true positives. An exact family match
  earns 1, a direct parent earns 0.5 and any other class earns 0. A2 is undefined
  when there are no true positives. It averages over the flows your tool found, so
  read it with identification recall, the share of all vulnerable flows found and
  named exactly.
- **S3** measures directed service hops and entry claims on completed chains.
  All 416 applications have one hop. The trace must visit the two services
  consecutively in a single thread. An application with J1 below 0.5 contributes
  zero to S3 and planted-CWE recall. A perfect S3 can coexist with false claims
  on blocked chains or controlled entries.

Report identification recall, naming precision, planted-CWE recall, chain J,
front-door J and chain precision alongside these measures. The text report prints the
flows found and named, naming precision, chain J and front-door J on the line of the
three scores. Use `--json` to inspect evidence for each flow,
entry claim and recovered hop. If a scan reported findings exclusively outside the
graph, use `--accept-no-application-findings` only after confirming coverage.
[Scoring.md](Scoring.md) gives the full attribution rules.

## 5. Verify the files

From the repository root, verify the benchmark tree before rewriting any
compile databases.

```bash
(cd Benchmarks && sha256sum -c SHASUMS256.txt)
```

Verify the scorer separately. Compare `scorer.sha256` in the JSON report with the
digest for that entry point in [Changelog.md](Changelog.md).

For an archived release, check the zip against `archive/SHASUMS256.txt`, unzip it, and run the
same check inside the release folder it holds:

```bash
cd archive && sha256sum -c SHASUMS256.txt --ignore-missing
unzip 2026.11.19.zip -d /some/where && cd /some/where/2026.11.19 && sha256sum -c SHASUMS256.txt
```

## FAQ

**Why do standalone classes have equal numbers of vulnerable and safe cases?**
Equal counts give each side the same weight in the sample. J uses rates, so flagging
every case gives J = 0 whenever both labels are present, even with unequal counts.
Application graphs contain more safe flows than vulnerable ones.

**Which generation should I score?**
All of them, each on its own. The modern folder shows how a tool handles current releases; the
legacy and long-term-support folders show whether it still recognizes the same weaknesses written
against the older APIs that much deployed code uses. Report the folders side by side rather than
pooled.

**My dependency scanner reports vulnerable packages in the legacy folders. Is that a defect?**
No. The legacy and long-term-support folders use the releases of their own lines, and some of those
lines carry published advisories, as such code does in the field. The answer keys label the code's
weaknesses only; dependency advisories are not part of the ground truth.

**Why publish a curated release?**
A fixed scope makes the benchmark practical to run. This draw includes 35 cases
per side for each framework and class, split across API generations. Rotating cases
limits the benefit of memorizing specific files.

**Where are the earlier releases?**
Under [`archive/`](archive/), one zip per release (`archive/<version>.zip`), kept unchanged and
listed with its SHA-256 in `archive/SHASUMS256.txt`. Each zip holds that release's folders and its
own `SHASUMS256.txt`.

**Does it test whether my tool understands a broken safeguard?**
Yes, in part. In the classes whose check can be bypassed, 34.3% of the vulnerable cases carry a check that
can be bypassed, and 36.6% a correct check on another value than the one that reaches the sink. A tool that reports nothing
once it sees a check misses them. The safeguards that fail in subtler ways are not in this release; see the
Readme's [What this release does not contain](Readme.md#what-this-release-does-not-contain).

**Can I train a model on the corpus?**
As with any benchmark, do not train on the exact corpus you then report a score against.

**My tool does not emit CWE identifiers. Can I still score?**
Yes. For standalone cases, use `--match-mode filename`. It counts any matching flag on
a vulnerable case as a true positive and any matching flag on a safe case as a false
positive. Report filename-mode scores separately from CWE-aware scores.

**Are labels hidden in the filenames?**
No. File IDs are shuffled and carry no class or label information. The CSV answer keys are the only
source of labels.

**I scored against 2026.07.22. Is that still valid?**
No. That release is withdrawn. See the README's
[Corrections and ground-truth disputes](Readme.md#corrections-and-ground-truth-disputes) section.

**I think a label is wrong. How do I report it?**
Open an issue on this repository that names the affected case, its published label, and the
semantic basis for disputing it. A published answer key is never silently replaced.

**Which Python do I need for the scorers?**
Python 3.8 or later. Both scorers use the standard library and the bundled
`scripts/shared/` modules. They have no external dependencies.

# Changelog

All notable changes to the BenchProctor published corpus and this repository are recorded here.

Corpora are versioned by release date (`YYYY.MM.DD`). A published release is never silently
replaced: a correction ships as a new release, and a withdrawal is recorded here with its reasons.

Format follows [Keep a Changelog](https://keepachangelog.com/).

## [2026.12.01] - 2026-12-01

A new draw of the whole curated release, scored by scorer 2.0: every folder under `Benchmarks/`
carries this version. 2026.11.22.1, the release it replaces, is kept whole in
`archive/2026.11.22.1.zip`. The standalone answer keys gain a fifth column, the mount form, and the
application flow keys a twelfth, `line_end`; a scorer that reads the earlier columns is unaffected.

### Scoring changes (scorer 2.0)

Both scorers are version 2.0, and `SCORING.md` states every rule. A score from scorer 2.0 is not
comparable with one from an earlier scorer; each report names the scorer version, the SHA-256 of
the answer key and of the SARIF, and the tool the SARIF declares.

What moves, and why:

- **CWE families.** A finding that names a narrower form of a case's weakness now counts (CWE-338
  for weak random, CWE-83 for cross-site scripting); the families come from MITRE's view 1000 and
  are listed in `SCORING.md`.
- **Reading a SARIF result.** Numbers in a taxonomy other than CWE are no longer read as CWEs
  (CAPEC-66 is not CWE-66), a tag must say CWE, and every CWE a string names is read. A result
  SARIF marks as no finding is not scored: kind `pass`, `notApplicable` or `informational`, a
  suppressed result, a baseline result the scan no longer finds.
- **Standalone.** Naming precision is reported beside the score: 1.0 when a detection names its
  class and no other, 1/k when it names k classes. A SARIF that reaches the cases under two folders
  (a scan of a whole language) is refused, because test names restart in every folder; a SARIF with
  findings but none on a case of the key is refused with the folders it did reach, instead of
  scoring 0. A case kept in its own directory (a Next.js `route.ts`, a SvelteKit `+server.ts`) is
  matched by that directory, and a class with cases on one side only reads n/a.
- **Applications, layer 1: the sink statement.** Each flow is located by its sink statement: the
  key's `line` and `line_end` are the first and last line of the statement that performs the flow's
  dangerous operation, one line for most flows, more where the statement opens a block or continues
  its arguments. A finding judges the flow when it is on the flow's file and its line is inside
  them. Scorer 1.0 accepted a finding within two lines of one recorded line. Each flow is judged
  once: a second finding on a judged flow and a finding on no declared flow are reported, never
  counted as false positives; the benign modules are declared flows, so flagging safe code is still
  charged there. Paths with backslashes, `file:` URIs and paths written relative to the graph's
  `applications/` directory match.
- **Applications, layer 2.** For each flow judged correctly, the CWEs of every finding on it: its
  CWE or a narrower form scores 1, its parent in the CWE hierarchy a half. Naming precision (1/k for
  a flow whose findings name k classes) is reported beside it, never in it.
- **Applications, layer 3.** Each application's chain score is measured against what it can give,
  so a perfect answer scores 1.0 on every application, with or without a front door (scorer 1.0
  capped an application reached over a queue at half of one with a front door); an application
  whose flow judgment is below the floor scores 0 and stays in the mean. A planted weakness counts
  when a finding on the sink statement of the flow that plants it names it, and the entry weakness
  only from a finding on the entry service's file that judged no flow, so a CWE tagged onto a sink
  finding is not a claim about the front door. A chain is claimed only when the tool's code flows
  cover every edge of it. Beside the score: chain J (completed chains claimed against blocked chains
  left unclaimed), front-door J (weak front doors reported against controlled ones) and chain
  precision. A SARIF that reaches two graphs' files is refused.

### Harness change: how the JavaScript and TypeScript cases are wired

Each JavaScript and TypeScript standalone folder used to mount every case with one line shape in
one routes file (`app.post('/X', require('./x').X)`), so a tool that does not follow that one
shape found no route for any case of the folder. Cases are now wired the ways real Express and Koa
code wires a handler: an inline `require`, a top-level module binding, a destructured `require`, a
sub-router module the routes module mounts, or a route table (TypeScript: a named import, a
namespace import, a sub-router module, a route table). Within each class both sides use every form
equally, so a form says nothing about the label. The answer key gains a fifth column, the mount
form; a scorer that reads the first four columns is unaffected, and `score_sarif.py` prints the
detection and false-positive rates per form beside the score. Scores on these folders may move:
that is the harness no longer deciding them, not a change in what the cases contain.

Reported by Tasomei: the defect in the JavaScript and TypeScript route wiring that this release
fixes. BenchProctor does not otherwise credit reports.

### Cases

- Every standalone web case reads its value from the request it handles, on both sides; a
  command-line program reads its arguments, standard input, environment, files or configuration.
  No standalone case reads a database row, cache entry, queue message or API response that nothing
  beside it writes.
- No case repeats the code of a case in the previous release, and no folder holds one case's code
  twice in a class and side.
- Label fixes: SSRF safe cases no longer follow redirects past their host check; command-injection
  safe cases end their options with `--` and run only the allowlisted program as a whole command;
  Django raw SQL queries the table of Django's own user model; PHP integer overflow wraps instead of
  truncating; PHP null dereference really dereferences; the C basename control keeps the file in
  its directory; weak-random cases issue the token for the account the request names, and no case
  hands that token back to the caller.
- A JavaScript Express folder with a case that reads a cookie mounts cookie-parser, so the cookie
  reaches the case.
- **Applications: a flow's sink call no longer tells its label.** In 2026.11.22 the planted
  weaknesses and benign modules of a graph took their sinks from a few draws per class and side,
  each side on its own, so in some classes of some graphs the sink call alone told vulnerable from
  safe: a rule that read nothing but the sink call scored a Youden's J of 0.28 to 0.41 on command
  injection, SQL injection, cross-site scripting and SSRF, averaged over the graphs, differing from
  one draw to the next.
  Both sides now draw from every sink their service renders for the class, taking them in turn,
  and a sink a service renders on one side only is drawn on neither. On this release that rule
  scores 0 or below in every single-flow injection class of the applications (command injection
  -0.14, SQL injection -0.15, cross-site scripting -0.45, path traversal -0.82, SSRF -0.02), and
  about 0 in the standalone folders' injection classes (from -0.40 to +0.06). It reads above 0
  where the API is the control, deserialization's safe parser (0.15), and on the unvalidated-URL
  chain (0.13).
- **C++ template XSS: the key points at the write that serves the page.** The cpp-httplib and CGI
  cases that fill a page template recorded the fill (`_page.replace`), three lines above the write;
  the key records the write, and the template serves through its own output API (cpp-httplib's
  `Response::body`, `fputs` to a CGI program's standard output), so the three XSS forms are three
  APIs on both sides.

### What moves

- Scores from scorer 2.0 are not comparable with scores from an earlier scorer (see Scoring
  changes); every report names its scorer version.
- Applications: a finding one or two lines off a flow's sink statement no longer judges it, and one
  on the write of a C++ template page now does.
- The JavaScript and TypeScript standalone folders: a tool that followed only the old one-line
  route shape now meets four or five shapes; the per-form table shows where it stops.
- The cases are a fresh draw: none repeats a case of 2026.11.22.

### Verified

- The release holds every rule on this draw: 15,372 standalone cases over 366 framework and class
  pairs, each pair and each generation folder balanced exactly; 368 applications with 5,294
  labeled flows (1,464 vulnerable, 3,830 safe), and in each graph, generation, service and class
  each side draws every sink of the class as often as any other, give or take one; no case repeats
  a case of 2026.11.22, and no folder holds one case's code twice in a class and side.
- Every source file went through its native toolchain, as
  [How the labels are verified](README.md#how-the-labels-are-verified) describes: every PHP, Ruby,
  C, C++, Bash and JavaScript file syntax-checked, none failing; every Python case parsed and
  checked for undefined names; the Java, Go, Rust and TypeScript folders compiled or type-checked
  whole, TypeScript with 5.9 for the legacy generation and 7.0 for the modern one; the routers of
  every JavaScript and TypeScript folder loaded; on every service graph 24 applications built the
  way the project builds.
- Against the release's perfect answer, the scorer and answer keys shipped in each folder score
  every standalone folder at +100% with naming precision 1.0, and every application graph at
  J = 1.0, CWE identification 1.0, chain score 1.0, planted-CWE recall 1.0, chain J 1.0 and
  front-door J 1.0, with no finding left unclaimed.
- The applications ran: on every service graph and in both generations, applications were built
  from their own Dockerfiles, started with their own `docker-compose.yml` and sent one request at
  the entry service, and in all twelve graph and generation pairs the marker reached the far end
  of the chain (in three pairs with the second application tried: the first one's sink rejected
  the marker without repeating it, as an undecodable base64 string, a URL with no host and a
  missing log file).
- The sink call alone, per class (the leave-one-out Youden's J of a rule that reads only a case's
  language and the call on its recorded line): in the applications, command injection -0.14, SQL
  injection -0.15, cross-site scripting -0.45, path traversal -0.82, SSRF -0.02, deserialization
  0.15 and the unvalidated-URL chain 0.13; in the standalone folders, the injection classes from
  -0.40 (cross-site scripting) to +0.06 (SQL injection), and above that only where the API is the
  weakness: weak random 0.92, deserialization 0.48, weak hash 0.36, weak cipher 0.27.

## [2026.11.22.1] - 2026-11-29

The two scorers of 2026.11.22, fixed. Every case, answer key, application and dependency file is
unchanged, byte for byte: the answer keys keep their `expectedresults-2026.11.22.csv` names. In
`Benchmarks/` only the scorers, the folder manifests (version and scorer checksum) and the folder
READMEs (their title) change. 2026.11.22 as published is kept whole in `archive/2026.11.22.zip`.

### Fixed

- **The application scorer read a CWE from the ruleId's digits alone.** `score_apps.py` stripped
  `CWE-` from the ruleId and joined every digit left, and never read a result's or a rule's
  properties, tags or CWE taxa. A tool that keeps the CWE on its rules scored 0 on CWE identification
  and planted-CWE recall even with every flow found, its correct finding at an application's entry
  was counted as a layer-1 false positive, and a rule whose own number matched the entry CWE (a rule
  named `G306`, say, in an application whose entry weakness is CWE-306) was taken for that weakness.
  It now reads a finding's CWEs exactly as `score_sarif.py` always has: from the ruleId when it is a
  bare number, `taint:N` or contains `CWE-N`; from the result's and the rule's properties and tags
  (for example `external/cwe/cwe-089`); and from CWE taxa. A finding carries every CWE it names.
- **`score_sarif.py --annotations-dir` scored every case as missed.** Annotation mode needs
  `vuln-code-snippet` markers, and no 2026.11.22 case carries one, so a tool scored 0 whatever it
  found. The scorer now stops with an error naming how many cases have no annotation. The default
  matching, by file and CWE, is unchanged.
- **Two sentences in the README and usage guide.** Case files carry one comment, a one-line
  `SPDX-License-Identifier: Apache-2.0` license header, where the documents said they carry none.
  And the safe and vulnerable cases of a class are balanced in number, not paired one to one, where
  the README spoke of a vulnerable case's "safe counterpart". Neither changes a case or a label.

### What moves

- Standalone scores: none. The default mode reads the same CWEs as before.
- Application scores move only for SARIF that names its CWEs in rule or result tags, properties or
  taxa, or whose ruleIds carry digits that are not a CWE. Layer-1 matching, the count of blocked
  chains claimed complete and the handling of a second finding on the same flow are unchanged.

### Verified

- The release was rebuilt from its own seed: every file other than the scorers and manifests came
  out byte-identical to the published 2026.11.22.
- Against the release's perfect answer, the new scorers score every standalone folder at +100% and
  every application graph at J = 1.0, CWE identification 1.0 and full planted-CWE recall, the same
  as the old scorers did. The same perfect answer with its CWEs moved into rule tags scores the same
  with the new scorers; the old application scorer gave it 0 for CWE identification on every graph.

## [2026.11.22] - 2026-11-22

A new draw of the whole curated release: every folder under `Benchmarks/` carries this version.
The folders it replaces moved into the archive, which now keeps one zip per release:
2026.11.19's nine languages and applications joined its C and C++ folders in
`archive/2026.11.19.zip`, 2026.11.19.1's C and C++ folders are in `archive/2026.11.19.1.zip`, and
the folder kept for 2026.11.16 became `archive/2026.11.16.zip`. `archive/SHASUMS256.txt` lists the
SHA-256 of every zip.

### Added

- **API generations.** Every framework is drawn in its API generations, each in its own folder
  beside the others: the modern line (`<framework>`), an older line that is still widely deployed
  (`<framework>-legacy`), and the long-term-support line where the project has one
  (`<framework>-lts`). Spring, Jakarta EE, Django and Symfony have all three; the other targets
  have legacy and modern. A class is written in each generation the way that line writes it: its
  framework release, language level and library APIs, including the deprecated APIs an older line
  still uses (`javax.*` on Java 11, `io/ioutil` on a `go 1.20` module, Express 4's `body-parser`,
  pydantic 1 validators, SQLAlchemy 1.4, rand 0.8, bash 3.2 idioms, C99 and C++14). The labels and
  controls are the same in every generation. A target's depth is split across its generations, so
  the release keeps its size: 46 folders over the 21 targets (21 legacy, 4 long-term support, 21
  modern), each with its own answer key, build files and pins. Each application is written in one
  generation of both its services, and each graph's applications are split between legacy and
  modern. The README lists every line.
- **Exact, vetted dependencies.** Every dependency manifest pins exact versions (`package.json`,
  `requirements.txt`, `composer.json`, `Gemfile`, `pom.xml`, `go.mod`, `Cargo.toml`); the
  applications' Node services ship a `package-lock.json` and their Python services a hashed
  `requirements.lock`, and every container image is pinned
  by tag and digest. Versions are the newest stable release of their line published on or before
  2026-10-22, and a later release is taken only where it fixes a published advisory. The legacy
  and long-term-support folders use their own lines' releases, so a dependency scanner reports the
  advisories still open in those lines; they are not part of the ground truth.

### Changed

- **Every weakness class draws from at least three sink forms per side.** In 2026.11.19 most
  classes outside C and C++ rendered a single sink statement per side: every Python SQL injection
  case, for example, called `cursor.execute` on a concatenated string, so a tool that models that
  one call scored the class and a tool that does not scored zero. Each class now ends in at least
  three distinct sink statements per side (a prepared statement built by concatenation and an ORM
  raw query beside the plain query, for SQL injection), and no form is more than 60% of a side.
  The documented exceptions are where a language's own tools offer fewer forms: Bash weak cipher
  (`openssl enc` and `gpg`), Bash XML external entity (`xmllint` and `xsltproc`, and `xmllint`
  alone on the safe side), JavaScript and TypeScript deserialization (`node-serialize` and a YAML
  loader extended with JavaScript types), and PHP deserialization's safe side, where `json_decode`
  can pass 60%. The applications draw the new forms too.
- **Safe server-side request forgery cases rely on a destination allowlist.** Resolving a host,
  checking the address and letting the HTTP client resolve it again is beaten by DNS rebinding,
  so that check no longer counts as a working control in a safe case. The applications'
  unvalidated-URL chain is blocked by an allowlist at its entry service in the same way.
- **The modern generation moves to current releases:** Java 25 with Spring Boot 4.1 and Jakarta EE
  11; Node 24 with Express 5, Koa 3, NestJS 12 and TypeScript 7; Python 3.14 with Django 6.1 and
  FastAPI 0.161; PHP 8.5 with Laravel 13 and Symfony 8.1; Ruby 4.0 with Rails 8.1; Go 1.27; Rust
  edition 2024.
- **The archive keeps one zip per release.** `archive/<version>.zip` holds that release's
  folders and its own `SHASUMS256.txt`, written reproducibly, and `archive/SHASUMS256.txt` lists
  every zip; the latest release stays as plain files under `Benchmarks/`.
- Every language folder carries the `score_sarif.py` with `--categories` and `--skip-categories`,
  and its README and `benchproctor-manifest.json` name the generation and line of every folder.

### Fixed

- **Safe cases a crafted URL could get past.** Some safe open redirect and request forgery cases
  checked the host with a parser that read a URL differently from the browser or the HTTP client
  (a backslash in Python and PHP, userinfo in Bash). Their checks now refuse those URLs.
- **PHP column names on MySQL.** Safe SQL injection cases that quote a column name wrote ANSI
  double quotes by hand. PostgreSQL and SQLite read those as an identifier, but MySQL and MariaDB
  in their default mode read them as a string, where a backslash in the value ends it early; ten
  such cases shipped in 2026.11.19 (Laravel and Symfony). They now quote in the connection's own
  dialect: in Laravel with the driver's quote character, in Symfony with Doctrine's platform
  quoting.
- **Identifiers that named the label.** C and C++ safe cases declared a variable named `safe`, and
  some Java cases used `safeMapper`, `unsafeYamlOpts` and `validatedName`, so a text search could
  sort them. They now use neutral names, and the release build refuses any such identifier.
- **A second weakness in some files**, none of which changed a label: Bash weak cipher passed its
  key on the command line; JavaScript weak cipher used an all-zero key; Bash request forgery cases
  let a URL starting with `-` act as a `curl` option; C and C++ redirect and cookie cases let CR
  and LF split the response; the C and C++ "secure" random tokens were one byte long.
- **Bash integer-overflow safe cases a large value defeated:** with a 19- or 20-digit request, the
  bound check errored out or wrapped to a negative number. The safe sides now bound the length
  first.
- **Application container files that could not build:** the deploy Dockerfiles created their user
  with BusyBox's `adduser -D` on Debian and Ubuntu bases, which have no such option. Each now uses
  the command its base image has.
- **Application services that did not run.** The Jakarta EE services never started: they declared
  no injection manager for Jersey, looked for their resources with a package scan that cannot read
  the packaged service, and declared their resource classes where Jersey could not call them, and a
  resource reading a JSON body had no JSON provider. The Express and NestJS entry services parsed no
  form or multipart body, and NestJS no raw or XML body, so a handler reading one received nothing.
  All of this shipped in 2026.11.19. Before this release, applications of every service graph and
  generation were built, started and sent a request with Docker (see the README's
  [How the labels are verified](README.md#how-the-labels-are-verified)).
- `composer.json` in the PHP folders now lists `phpseclib/phpseclib`, which the weak cipher cases
  use.

Per-language totals:

| Language | Framework targets | Generation folders | Classes per target | Cases |
|---|---|---:|---:|---:|
| Java | Spring, Jakarta EE | 6 | 18 | 1,440 |
| Python | Flask, Django, FastAPI | 7 | 18 | 2,160 |
| Go | Gin, net/http | 4 | 15 | 1,200 |
| Rust | Actix-web, Axum | 4 | 15 | 1,200 |
| TypeScript | NestJS, Express | 4 | 18 | 1,440 |
| JavaScript | Express, Koa | 4 | 18 | 1,440 |
| PHP | Laravel, Symfony | 5 | 18 | 1,440 |
| Ruby | Rails, Sinatra | 4 | 17 | 1,360 |
| C++ | cpp-httplib, standalone | 4 | 22 | 2,112 |
| C | standalone | 2 | 19 | 1,140 |
| Bash | standalone | 2 | 11 | 440 |
| **All 11 languages** | **21** | **46** | **25 in union** | **15,372** |

Applications: 368 over six graphs, 5,284 labeled flows (1,460 vulnerable, 3,824 safe).

## [2026.11.19.1] - 2026-11-19 (C and C++)

A deeper C and C++ draw, published the same day as 2026.11.19. Only `Benchmarks/standalone/c` and
`Benchmarks/standalone/cpp` change; the other nine languages and the applications stay at
2026.11.19. The 2026.11.19 C and C++ folders moved to
[`archive/2026.11.19/`](archive/2026.11.19/) with their own `SHASUMS256.txt`.

### Changed

- **Each C and C++ memory-safety and integer-overflow class draws from three sink forms.** In
  2026.11.19 every case of a class used one sink statement. In `use_after_free`, for example,
  every vulnerable case printed the freed pointer with `printf`, so a tool that does not model
  `printf` scored zero on the whole class. The labels were right; the class tested one shape. Now:
  - stack and heap buffer overflow: `strcpy`, `memcpy` of the input's length and terminator,
    `sprintf` into a fixed buffer;
  - buffer over-read: a read loop, `memcpy` out of the buffer, `fwrite` (C) or `cout.write` (C++)
    of an input-sized span;
  - use after free: the freed pointer printed, dereferenced, or wiped with `memset`;
  - integer overflow: `atoi(x) + 1` into an allocation, a count times a record size into an
    allocation, a quantity times a unit price.
- **Deeper sampling:** 30 vulnerable + 30 safe cases per class in C (1,140 cases, up from 640)
  and 24 + 24 per class and framework in C++ (2,112, up from 1,520).
- The bundled `score_sarif.py` in the C and C++ folders takes `--categories` and
  `--skip-categories` (see the scorer update below).

### Added

- **Three C and C++ classes:** double free (CWE-415), memory leak (CWE-401) and use of an
  uninitialized variable (CWE-457), each with three sink forms: a pointer freed through an alias,
  on an error branch and again on the normal path, or twice by a cleanup loop; a block never
  freed, skipped by an early return, or lost when its only pointer is overwritten; an array slot
  or branch-only scalar, a struct field never set, or a branch chain without a final `else`.

Per-language totals (only C and C++ changed):

| Language | Framework targets | Classes per target | Cases |
|---|---|---:|---:|
| C++ | cpp-httplib, standalone | 22 | 2,112 |
| C | standalone | 19 | 1,140 |
| **All 11 languages** | **21** | **25 in union** | **15,372** |

## [Scorer update] - 2026-11-19

### Changed

- **`scripts/score_sarif.py` scores a declared scope.** `--categories` scores only the listed
  classes and `--skip-categories` leaves the listed ones out, so a tool that does not attempt a
  class (an analyzer that does no LDAP checking, say) is not averaged over it. The summary names
  the classes left out. A class name not in the answer key, or an unknown option, is now refused
  instead of silently ignored.
- The summary described a 0% score as "random guessing (no better than a coin flip)". It now
  reads "no measured discrimination", as this README always has: flagging every case and
  flagging none both score 0%, and so does a class a tool does not attempt.
- The copies bundled in release 2026.11.19's language folders are part of that release and are
  unchanged; the C and C++ folders of 2026.11.19.1 carry the new scorer, and the other language
  folders pick it up in their next release.

## [2026.11.19] - 2026-11-19

A rotation of the curated release with deeper sampling and two more application graphs, published
as plain files instead of zips. Every folder under `Benchmarks/` carries this version.

### Changed

- **Published as plain files.** The cases and answer keys are regular files under `Benchmarks/`,
  readable here without downloading or unpacking anything, with one `SHASUMS256.txt` over every
  file. Release 2026.11.16 moved to [`archive/2026.11.16/`](archive/2026.11.16/), unpacked, with
  its own `SHASUMS256.txt`; its original zips remain in this repository's history.
- **20 vulnerable + 20 safe cases per framework and class pair**, up from 3: 14,280 standalone
  cases over the same 357 pairs (11 languages, 21 framework targets, 22 weakness classes). One case
  now moves a framework's headline score by well under one point.
- **368 applications over 6 service graphs**, up from 60 over 4, at 4 applications per class and
  side on each graph: 5,299 labeled flows, 1,473 vulnerable and 3,826 safe. Two graphs are new, and
  they are the first that do not start in JavaScript or TypeScript: FastAPI to Spring (Python to
  Java) and Jakarta EE to NestJS (Java to TypeScript).

### Added

- **Dependency manifests for every standalone framework.** Each Python, JavaScript, TypeScript, PHP
  and Ruby framework folder carries `requirements.txt`, `package.json`, `composer.json` or a
  `Gemfile`, derived from what its cases import, as Java, Go and Rust already did with `pom.xml`,
  `go.mod` and `Cargo.toml`. A tool that resolves types can install exactly what the cases use.
- Each standalone folder's README and `benchproctor-manifest.json` list the third-party libraries
  its C and C++ cases include, with their Fedora and Debian packages.

### Fixed

- The C cases' build prerequisites are documented (issue #1). In 2026.11.16, 22 of the 96 C cases
  called SQLite, libcurl or OpenSSL and nothing said so; the README's
  [C and C++ prerequisites](README.md#c-and-c-prerequisites) section gives the packages. In
  2026.11.19, 142 of the 640 C cases and 17 of the 1,520 C++ cases need a library.

Per-language totals:

| Language | Framework targets | Cases |
|---|---|---:|
| Java | 2 | 1,440 |
| Python | 3 | 2,160 |
| Go | 2 | 1,200 |
| Rust | 2 | 1,200 |
| TypeScript | 2 | 1,440 |
| JavaScript | 2 | 1,440 |
| PHP | 2 | 1,440 |
| Ruby | 2 | 1,360 |
| C++ | 2 | 1,520 |
| C | 1 | 640 |
| Bash | 1 | 440 |
| **Total** | **21** | **14,280** |

## [2026.11.16] - 2026-11-16

Releases resume as a curated release: a small, fresh draw, easy and medium difficulty only, on a
fixed list of frameworks and weakness classes. Every bundle under `Benchmarks/` carries this
version.

### Added

- **2,142 standalone cases**, split exactly 50 / 50: 1,071 vulnerable and 1,071 safe. All 11
  languages across the same 21 framework targets as before, 22 weakness classes mapped to 22
  distinct CWE IDs, and 3 vulnerable + 3 safe cases for each of the 357 framework and class pairs.
- **60 multi-service applications**, new in this release: two services that call each other over
  HTTP, each with its own container file, in TypeScript, JavaScript, Python, Java and C++. They
  hold 860 labeled flows (234 vulnerable, 626 safe) over 4 service graphs.
- `scripts/score_apps.py`, the standard-library scorer for the applications. It reports flow
  judgment, CWE identification and chain reconstruction side by side.

Per-language totals:

| Language | Framework targets | Cases |
|---|---|---:|
| Java | Spring, Jakarta EE | 216 |
| Python | Flask, Django, FastAPI | 324 |
| Go | Gin, net/http | 180 |
| Rust | Actix-web, Axum | 180 |
| TypeScript | NestJS, Express | 216 |
| JavaScript | Express, Koa | 216 |
| PHP | Laravel, Symfony | 216 |
| Ruby | Rails, Sinatra | 204 |
| C++ | cpp-httplib, standalone | 228 |
| C | standalone | 96 |
| Bash | standalone | 66 |

### Changed

- **Scope.** This release contains no case built around an ineffective safeguard and none of the
  deepest propagation patterns. A vulnerable case has no safeguard; a safe case has one that works.
- **Sizes.** There is one size. The `quicktest`, `normal` and `enterprise` sizes are gone.
- **Archives.** One ZIP per language and one for the applications, with forward-slash paths. They
  extract with any standard tool.
- **`score_sarif.py`.** The score legend printed doubled percent signs (`+100%%`); it now prints
  `+100%`. Scoring is unchanged.

### Removed

- **Release 2026.07.22 is withdrawn**, and its bundles are removed from this repository together with
  its history. An audit before this release found, in families that release was built from:
  - a wrong `safe` label on 314 cases: some safe SQL injection cases guarded the value with a
    character allowlist and then placed it unquoted in the statement, which left them exploitable
    (the input `id` turns `WHERE id = id` into a condition that matches every row). A scan of
    every file in the withdrawn bundles found 116 in Java and 198 in Python, and none in the other
    nine languages. By size: `quicktest` 58, `normal` 87, `enterprise` 169. Direction of the
    change: `safe` cases that should have been `vulnerable`;
  - safe cases whose dangerous line could never run, because the value was wrapped in fixed text
    and then checked as a whole. The label was right; the case tested nothing;
  - request handlers in Java, Rust and Ruby that read command-line input, an entry point that
    cannot occur in a deployed service. No label was wrong;
  - unidiomatic Java: unused imports, a persistence factory built on every request, and repository
    types declared inside a handler. No label was affected.

  Only the first item changed a label. Scores reported against 2026.07.22 should not be compared
  with scores on any later release.

## [Releases halted] - 2026-10-09

Further releases are halted indefinitely, until we choose otherwise, due to the nature of
competition and the AI industry converging towards SAST-based solutions. Release `2026.07.22`
remains the latest published corpus, and every bundle under `Benchmarks/` still carries that version.
The halt ended on 2026-11-16 with release `2026.11.16`, in curated form.

### Removed

- The documentation for a planned next release. It described an application shape, a wider
  framework surface, and a Solidity emitter; that release will not ship, so the README, usage guide,
  and roadmap now describe the published `2026.07.22` corpus only.

### Changed

- **How the labels are verified, corrected.** Before release, one case for every sink and sanitizer
  combination, in every language and framework, was compiled or syntax-checked by its native
  toolchain. The published sizes add source and propagator variants around those combinations that
  were not each compiled individually. The earlier "every file" wording overstated this.
- **Extracting on Linux and macOS, documented.** The `2026.07.22` archives store paths with Windows
  `\` separators. `unzip` prints a warning and converts them to folders; some other extractors, such
  as Python's `zipfile` module, keep the `\` in the file names.

## [2026.07.22] - 2026-07-23 (withdrawn 2026-11-16)

Full standalone corpus: all 11 languages as single-file finding cases. Withdrawn on 2026-11-16;
see `2026.11.16` above for the reasons. Its bundles are no longer distributed.

### Added

- All 11 languages (Java, Python, Go, Rust, TypeScript, JavaScript, PHP, Ruby, Bash, C, C++) across
  21 framework targets, in three sizes (`quicktest`, `normal`, `enterprise`).
- **2,938,418 labeled cases**, split exactly 50 / 50: 1,469,209 vulnerable and 1,469,209 safe.
- 242 emitted categories mapped to 231 distinct CWE IDs.
- 2,172 companion and shared-runtime files required by some cases; part of their suite's code, not
  scored separately.

Per-size totals:

| Size | Vulnerable | Safe | Total |
|---|---:|---:|---:|
| `quicktest` | 59,100 | 59,100 | 118,200 |
| `normal` | 420,333 | 420,333 | 840,666 |
| `enterprise` | 989,776 | 989,776 | 1,979,552 |
| **Total** | **1,469,209** | **1,469,209** | **2,938,418** |

Per-language totals:

| Language | Framework targets | Labeled cases |
|---|---|---:|
| Java | Spring, Jakarta EE | 307,556 |
| Python | Flask, Django, FastAPI | 447,132 |
| Go | Gin, net/http | 284,096 |
| Rust | Actix-web, Axum | 282,448 |
| TypeScript | NestJS, Express | 304,696 |
| JavaScript | Express, Koa | 304,696 |
| PHP | Laravel, Symfony | 299,156 |
| Ruby | Rails, Sinatra | 295,016 |
| C++ | cpp-httplib, standalone | 247,512 |
| C | standalone | 49,520 |
| Bash | standalone | 116,590 |

### Bundles

- 33 logical language-size bundles (11 languages times 3 sizes). Six enterprise bundles exceeded the
  per-file limit and were split into two parts, producing 39 final ZIP files.
- The final ZIP set occupies 1,587,819,973 bytes (1,514.3 MiB), verified by `SHASUMS256.txt` and
  per-file checksum sidecars.

### Docs

- Corrected the shipped web-risk coverage figures: 205 of 249 mapped CWEs covered (82.3%).
- Added the toolchain-verified, no-slop due-diligence description of how labels are verified.

## [2026.2] - 2026-06-22

First published corpus: Java and Python standalone finding cases only, as the start of a phased
language rollout. Superseded by `2026.07.22`, which added the remaining nine languages.

## [Initial] - 2026-05-30

First public repository: the standard-library SARIF scorer, the Apache-2.0 license, and the
BenchProctor scope and positioning. Tooling and documentation only, no corpus bundles yet.

# Changelog

All notable changes to the BenchProctor published corpus and this repository are recorded here.

Corpora are versioned by release date (`YYYY.MM.DD`). A published release is never silently
replaced: a correction ships as a new release, and a withdrawal is recorded here with its reasons.

Format follows [Keep a Changelog](https://keepachangelog.com/).

## [2026.12.27] - 2026-12-28

A new draw of the whole curated release, and the first with BenchProctor scorers 3.1.0. The languages,
frameworks, weakness classes, depth and answer-key columns are those of 2026.12.23, the release it replaces,
which is kept whole in `archive/2026.12.23.zip`.

| Entry point | Scorer 3.1.0 SHA-256 |
|---|---|
| `score_standalone.py` | `a69708d6dfcd34f481c0eada0a5c4823ae2938f917a276dd99b49c550a811301` |
| `score_apps.py` | `ac667d4b2f5280c172e6e28e2fad8995d7f7b3a13aad550e77c0f03e434b9974` |

### Added

- **Identification recall** for the applications: the share of all vulnerable flows that a tool found and
  named with the exact class (`layer2.identification_recall`, out of `layer2.vulnerable_flows`). A2
  averages over the flows a tool found, so a tool that finds one flow and names it has A2 = 1.
  Identification recall also counts the flows it missed.
- **The triple's line in the text report** now gives the numbers to read it with: the flows found and
  named, naming precision, chain J and front-door J. S3 measures recovery alone; a claim on a blocked
  chain or on a guarded front door shows in the last two.

### Changed

- **Naming precision in `score_standalone.py` reads all the findings on a case together.** A case on which
  they name `k` benchmark classes earns `1/k`. The best single finding used to decide, so a tool that
  reported one result per class kept a naming precision of 1.
- **Names.** The names a standalone case invents are drawn for its class's cases together, so that both
  sides of a class hold the class's words as often.
- **C and C++ programs.** Every case of the C and C++ standalone and standalone-legacy folders is a whole
  program: its file ends with a `main` that calls the case.
- **Dependencies with new advisories.** axios moves from 1.21.0 to its fixed release 1.22.0
  (GHSA-26pv-57r2-4g6r) in the JavaScript and TypeScript folders and in the Node services, and ammonia
  from 4.2.5 to 4.2.7 (RUSTSEC-2026-0716, also GHSA-ghm4-992v-x4fj) in the Rust folders. Two stay.
  jjwt-impl 0.12.5 in the Java folders: GHSA-j78m-9g88-c867 affects every release,
  and the parser every case builds configures no decryption key, so it refuses a compressed encrypted token
  before inflating it. Spring Framework 6.2.19 in the long-term-support folder: GHSA-96vf-qc2m-7q49 and
  GHSA-cqhh-73qg-8434 are fixed only in the 7.0 line, and no case binds request data onto an object or uses
  server-sent events, the functional web framework or `XsltView`.

### Corrections to 2026.12.23

A published release is not edited. These are the defects found in 2026.12.23 after it was published, the
cases each affected, and what this release changes.

**Safe cases a crafted request got past.**
- Trust boundary violation: 51 safe cases (JavaScript 6, TypeScript 5, Go 4, Rust 13, Python 6,
  Ruby 6, PHP 7, Java 4) stored the request's value under a key that says it was verified, and their check
  admits any word, `admin` among them. The keys now name what they hold.

**Cases whose flaw, or whose check, could not take effect.**
- C and C++ standalone cases with no program entry: 372 cases (c/standalone 128,
  standalone-legacy 164, cpp/standalone 42, standalone-legacy 38; 186 vulnerable) read `argv` in a
  function nothing called, since no file held a `main`.
- Bash XML external entity: 12 vulnerable cases (half in each Bash folder) and their
  12 safe twins sent the parse to `/dev/null`, so an expanded entity reached no reply. Both sides now
  answer with the parsed name.
- Go command injection: 13 vulnerable cases and 9 safe ones (gin 3 vulnerable and 2 safe, gin-legacy 4 and 3, net_http 3 and 2, net_http-legacy 3 and 2) put the request's value into a
  Python program run with `python3 -c`, so no shell read it: code injection under a command-injection key.
  The form now runs `sh -c`.
- Code injection whose allowed values are no code: 181 safe cases (Python 72, JavaScript
  24, TypeScript 24, Ruby 24, Java 22, PHP 15) evaluated a value their check
  allowed that the language cannot run: sort words such as `asc` (130), Python's `true` and `false` in
  lower case (36), and PHP snippets run with `php -r` and no statement end (15). Every allowed
  value raised an error, so the case tested nothing. Each allowed value now selects code the language runs.
- PHP code injection: 16 safe cases (laravel 4, laravel-legacy 4, symfony 2, symfony-legacy 3, symfony-lts 3) answered with a
  lookup and called neither `eval` nor `php -r`, which their vulnerable twins call. They now carry the
  checked value into the same call.
- SQL injection with a sort allowlist: 81 safe cases (Bash 11, Go 10, JavaScript 10, PHP 8,
  Python 16, Ruby 6, Rust 10, TypeScript 10) and 88 vulnerable ones whose allowlist can be bypassed
  (the same languages and Java) put the allowed word into the query as a column, so `asc`, `desc` and
  `created`, which the `users` table cannot order by, made the query fail; in Python's batch update no
  word ran. The words now select a column, and a value the broken allowlists let through still reaches the
  query unchanged.
- C and C++ SQL injection: 24 cases (4 in each of the six C and C++ folders;
  12 vulnerable, 12 safe) ran a side query reading `COALESCE(title, )`, which no database parses. The
  check that query belonged to guards another value, so no label changed.

**Text that marked a case's side.** In ten classes a line or literal stood on one side only, so the
label could be read without following the flow:
- weak password hashing: the encoding and stored format of the pepper or digest (170 cases: Go
  86, PHP 29, JavaScript 19, Rust 19, TypeScript 17);
- C and C++ weak random: the shape of the safe token and its error reply (105 safe cases);
- JavaScript and TypeScript insecure cookie: a prefixed cookie name on safe cases only (96);
- JavaScript and TypeScript weak cipher: the output file names and log text (106);
- Go weak random: the clock, on vulnerable cases only (70);
- Java XML external entity: a parser built in one chained call, on vulnerable cases only (53);
- JavaScript and TypeScript null dereference: a reply after an `if` whose branches both returned, on safe
  cases only (48);
- JavaScript and TypeScript TLS verification: a safe case setting the default (35);
- Java insecure direct object reference: a table seeded on safe cases only (24);
- SQL injection with an integer check: an unquoted number on safe cases only (29: Bash
  12, Python 11, Rust 6).
The text is now drawn per pair of cases or written on both sides.

**Names that leaned to the safe side.** The names a case invents came from one pool for both sides, but a
safe case also names its check, and each case took its class's one-word names first, so the safe cases held
more of them: 1.66 a case against 1.18 on the vulnerable side, in 206 of 254 language and
class groups. No name stood on one side only.

**The Readme's share of checked cases.** The Readme said that about 70% of the vulnerable cases carry a
check. That holds in the classes whose vulnerable cases carry checks (70.9%); over all classes it was
9,278 of 17,185 (54.0%). The Readme now states the share with its scope.

No label of the cases above was reversed except the 51 trust boundary cases, which were labeled
`safe` and should have been `vulnerable`.

### What moves

- The cases are a fresh draw: none repeats a case of 2026.12.23.
- J, J1, A2, S3 and every count are computed as by scorer 3.0.0. Standalone naming precision falls for a
  tool that names more than one benchmark class on a case.
- The scorer hashes. Score every tool of a comparison with one scorer version. The JSON report stays at
  schema 3, with the two fields above added to `layer2`.
- A difference from a 2026.12.23 score is a difference of the cases, not of the tool.

### Verified

- The release holds every rule on this draw: 34,370 standalone cases over 491 framework and class
  pairs, each pair and each generation folder balanced exactly, every side over at least three sink forms;
  416 applications with 5,990 labeled flows (1,659 vulnerable, 4,331 safe), and in each graph, generation,
  service and class each side draws every sink of the class as often as any other, give or take one; no
  case repeats a case of 2026.12.23, and no two cases share their code.
- Every vulnerable standalone case has a safe case of its class on the same source, path and sink
  (17,185 of 17,185). Of the vulnerable cases, 2,676 run a check that can be bypassed, 6,602 a correct
  check of another value and 7,907 none; in the classes whose check can be bypassed, that is 34.3%,
  36.6% and 29.1%.
- No name a case invents stands in five or more cases of one side of a class and in none of the other, and
  both sides hold the class's one-word names as often (1.18 a case).
- The release passed the language checks and strict TypeScript compilation. The TypeScript services
  check passed all 292 units across four standalone folders and 288 services.
- Every case in the four C and C++ standalone and standalone-legacy folders was built with
  AddressSanitizer, UndefinedBehaviorSanitizer and LeakSanitizer and run on extreme inputs through its
  arguments, standard input and request variables (3,920 cases), the C cases also through GCC's
  `-fanalyzer`; every safe case ran without a sanitizer report. Of the 70 vulnerable cases of each memory
  class, the same run flagged divide by zero, null dereference and use after free in all 70, memory leak in 60, double free in 56, buffer overflow in 54, buffer over-read in 52, integer overflow in 51, heap overflow and format string in 49 and uninitialized variable in 20; a sanitizer reports a flaw only on an input that drives it,
  so these are a floor, not the count of real flaws. The clang 18 static analyser reported all 70
  vulnerable C++ uninitialized-variable cases and none of the 70 safe ones. In that build GCC's analyser warned
  on ten safe C cases, each at the same copy of a comma-separated field whose length the end of the
  input bounds: a misreading of correct code, which stays.
- The scorers in `scripts/` and the published answer keys score the reference results for every standalone
  folder at +100% with naming precision 1.0, and every application graph at J = 1.0, CWE identification
  1.0, identification recall 1.0, chain score 1.0, planted-CWE recall 1.0, chain J 1.0 and front-door J
  1.0, with no finding left unclaimed. The 368 shipped scorer tests pass.
- 183 saved scans by eight static analysis tools were scored with 3.0.0 and with 3.1.0: the
  179 that both accept score the same in every field 3.1.0 does not change, and a second, independent
  reading of the scoring rules agrees on each; both scorers refuse the other four.
- One application ran successfully for each of the 12 graph and API generation pairs.
- Six open-source scanners (bandit, gosec, Psalm, Semgrep, opengrep and Bearer) ran over the release. Their findings on safe standalone cases that name another weakness than the case's class (13,973, in 730 groups of scanner, rule, language and class) were screened: every group that fires only or mostly on safe cases was read on its files, and the others sampled. Each is a tool's misreading of correct code, a lint, or the check or the API a class's safe cases use by design.
- GCC 13.3's `-fanalyzer` ran over the two C folders with their own compile commands. Every scan of this release,
  the scanners' 160 and GCC's two, scores the same under 3.0.0 and 3.1.0 in every field 3.1.0 does
  not change, and the second reading agrees on all 160 it scores.
- The sink call alone, per class (the leave-one-out Youden's J of a rule that reads only a case's
  language and the call on its recorded line): in the applications, from -1.00 (buffer overflow, double free and uninitialized variable) to
  -0.13 (deserialization), SQL injection -0.29 and command injection -0.55 among them; in the
  standalone folders, the injection classes from -1.00 (LDAP injection, XPath injection, log injection and code injection) to -0.33 (SQL injection),
  command injection -0.51, and above zero only where the API is the weakness: weak random 0.92, weak cipher 0.34, weak hash 0.28 and deserialization 0.02.

## [2026.12.23] - 2026-12-23

A new draw of the whole curated release. The languages, frameworks, weakness classes, depth and answer-key
columns are those of 2026.12.15, the release it replaces, which is kept whole in `archive/2026.12.15.zip`.
Two things change what a score means: vulnerable cases now carry checks too, and the names a case
invents no longer mark its side. The scorers are unchanged at 3.0.0: the same files and hashes as 2026.12.15.

| Entry point | Scorer 3.0.0 SHA-256 |
|---|---|
| `score_standalone.py` | `49e8cfde2dc2124bfd9a9c929b52175a99961c2d66138432796d1386b80bff2c` |
| `score_apps.py` | `c02a3b32da91d67677f9350b3dd329a828c0cb47ad3003653e2118146717d586` |

### Added

- **Vulnerable cases with a check that does not hold.** In about 70% of the vulnerable standalone cases of
  a class, the code runs a check. In half of those the check can be bypassed: a pattern left open at one
  end, a filter that misses a form of the attack, a cap that comes too late. In the other half the check is
  correct and guards another value of the request, while the value that reaches the sink goes unchecked. A
  tool that takes the presence of a check for safety now reports fewer of these cases and loses
  detections. Where the safe version of a class differs by the API it calls (the cryptographic classes
  among them), the vulnerable cases stay as they were; where no check of a class can be half right, the
  checks all guard another value.
- **Safe cases drawn against vulnerable ones.** Each safe case is drawn with the same source, path and sink
  as a vulnerable case of its class. What separates them is the check, not the route the value takes.
- **Origin check and rate limit in the Node services** of the applications, and a CSRF token in the Spring
  services for requests that carry cookies.
- **`Contributing.md` and `Credits.md`.** How to report a defect, and how the reporter of a confirmed one
  adds themselves to the credits with a pull request that a check verifies.

### Changed

- **Names.** The names a standalone case invents (variables, parameters, helpers, constants, types)
  are drawn from one pool of neutral words, for vulnerable and safe cases alike.
- **C log injection** no longer draws `syslog`: a common system logger escapes line breaks on receipt.
- **The `Host` header** is no source of a class whose attack needs characters no host name holds, and
  `Accept` is none of the Rails cases.
- The Koa folders pin `@koa/router` 15.7.2. The legacy Koa folder keeps 12.0.2, the newest release of
  its line, whose open advisories a dependency scanner reports.
- **Dependencies with advisories published since 2026.12.15** move to their fixed releases: Tomcat embed
  11.0.29 and 10.1.62 in the Spring folders and services, axios 1.21.0, parse5 8.1.1 and semver 7.8.6 in
  the TypeScript folders and services, guzzle 8.5.5 in the PHP folders, sqlparse 0.6.1 in the Django
  folders and services. Two stay: mysql2 3.24.4, which the Prisma command-line tool pins exactly and
  which no service uses to reach a database, and Koa 3.2.1, whose one advisory is rated low.
- `Usage.md` lists what a case expects from its environment to run.
- `Scoring.md` says what the scorer already did: a SARIF result without a `kind` counts as a finding, as
  SARIF 2.1.0 defines it, whatever its `level`. A tool that reports such results as remarks should export
  them with the `kind` `informational`, or filter them out and publish that filter with its scores.

### Corrections to 2026.12.15

A published release is not edited. These are the defects found in 2026.12.15 after it was published, the
cases each affected, and what this release changes.

**Names and checks that gave the label away.** The Readme and `Usage.md` said that cases hold no
label-bearing identifiers. That was wrong for 2026.12.15:
- The variable `processed` stood in 4,784 of the 17,185 safe standalone cases and in no vulnerable one.
  Counting every name found in at least 20 files of one side of a language and in none of the other, names
  marked 9,225 safe cases (53.7%) and 374 vulnerable ones (2.2%).
- Vulnerable cases carried no check at all, so the presence of one said "safe".
- In Java log injection every safe case replaced line breaks, whatever its check was, and no vulnerable one
  did.
A tool that follows data flow is not affected. A tool or model that matches text could score on these marks
without reading the flow, so compare such scores on 2026.12.15 with care.

**Safe cases a crafted request got past.**
- Rails open redirect: 7 safe cases (rails 3, rails-legacy 4) ended in `redirect_back_or_to` with
  `allow_other_host: true`, which follows the request's `Referer` before it looks at the checked value.
- Java LDAP injection: 6 safe cases put the value into a distinguished name and escaped the characters of
  a filter only, so a comma passed.
- PHP CSV injection: 5 safe cases wrote through `fputcsv` with its default backslash escape, which lets a
  value close its field and open another that starts with `=`.
- SQL injection through TypeORM: identifier quoting with `driver.escape()` wraps the name in double quotes
  and doubles none inside it, so a value carrying a quote closes the identifier and the rest of it runs in
  the `ORDER BY`. One standalone safe case (javascript/koa, BenchmarkTest00184) and six safe application
  flows (express_ts-flask 1, express_ts-httplib 2, jakarta-nestjs 2, nestjs-spring 1) used it. The
  identifier is now quoted with pg's `escapeIdentifier`.

**Cases whose check never ran.**
- Java unverified signature: 17 safe cases (spring 3, spring-legacy 3, spring-lts 3, jakarta 2,
  jakarta-legacy 3, jakarta-lts 3) verified a token with jjwt while their folder declared only its API,
  so the check threw for a valid and a forged token alike. The folders now declare the implementation.

**Cases whose flaw, or whose sink, could not take effect.**
- XPath injection: 329 cases evaluated the query over an empty or constant document: Go 27, JavaScript 23,
  TypeScript 23, Ruby 46 and Python 210 (164 vulnerable, 165 safe). Another 187 queried the real document
  and threw the answer away: Java 47 and Rust 140 (93 vulnerable, 94 safe). Every case now reads the users
  document and answers from the result.
- Java log injection on Jakarta: 23 cases (12 vulnerable, 11 safe) logged through SLF4J in folders with no
  logging backend, so nothing was written. The folders now declare one.
- C log injection through `syslog`: 19 cases (9 vulnerable, 10 safe), see above.
- Log injection where the line break never arrived: 5 vulnerable Python cases, whose path joins the words
  with spaces, and 7 vulnerable PHP cases (laravel 2, laravel-legacy 1, symfony 3, symfony-lts 1), which do
  the same or read the name of an uploaded file, from which PHP drops it.
- Ruby cases that normalized a header or the raw body to Unicode: 54 (27 vulnerable, 27 safe; rails 11,
  rails-legacy 15, sinatra 16, sinatra-legacy 12). Rack hands both over as bytes, which `unicode_normalize`
  refuses, so the request failed before the sink. The text is now decoded first.
- Python TLS verification: 87 cases (41 vulnerable, 46 safe) called `urllib.request` and imported only
  `urllib.parse`, so the call failed unless another module had loaded it.
- Rails cases that read the `Accept` header: 76 (40 vulnerable, 36 safe). Rails answers 406 to a value that
  is no media type, so most payloads never reached the case.
- C++ and Bash cases that read the request path kept its leading slash. Where the case parses the value as
  a number or holds it to an exact pattern, the request's value never reached the sink: the number read as
  0, or the pattern refused it and the case stopped or fell back to a fixed value. C++ 22 (9 vulnerable,
  13 safe), Bash 10 (safe).
- Django SQL injection: 3 safe cases (django 1, django-legacy 2) held the value to sort keys of which none
  names a column of `auth_user`, the table they sort, so every value the check allowed made the query fail.
  Two of their three forms (`raw` and `RawSQL`) no longer draw that check.

No label of the vulnerable cases above was reversed; the 19 safe standalone cases and the 6 safe application
flows that could be exploited were labeled `safe` and should have been `vulnerable`. The Python path-parameter count of the 2026.12.15 changelog
(31 cases) was checked again and is right.

**Safe weak-cipher cases with a flaw outside their class.** Their labels stand: neither uses a broken
cipher.
- JavaScript and TypeScript: 11 safe cases (javascript express 2, express-legacy 1, koa 1, koa-legacy 1;
  typescript express_ts 1, express_ts-legacy 1, nestjs 2, nestjs-legacy 2) decrypted AES-256-GCM without
  pinning the length of the tag, so Node accepted a tag of 4 bytes from the request and the seal held
  32 bits. The decryption now requires all 16 bytes.
- PHP: 14 safe cases (laravel 4, laravel-legacy 3, symfony 2, symfony-legacy 3, symfony-lts 2) wrapped
  the data key, then replied with a variable that only the vulnerable cases write, so the reply raised
  an undefined-variable error (a server error under Laravel) and never sent the key. They now send the
  key they wrapped.

### What moves

- The cases are a fresh draw: none repeats a case of 2026.12.15.
- Expect lower detection from tools that stop at any check, and more false alarms from tools that ignored
  checks before. A difference from a 2026.12.15 score is a difference of the cases, not of the tool.
- The scorers and the scoring rules are those of 2026.12.15.

### Verified

- The release holds every rule on this draw: 34,370 standalone cases over 491 framework and class
  pairs, each pair and each generation folder balanced exactly, every side over at least three sink
  forms; 416 applications with 5,991 labeled flows (1,660 vulnerable, 4,331 safe), and in each graph,
  generation, service and class each side draws every sink of the class as often as any other, give
  or take one; no case repeats a case of 2026.12.15, and no two cases share their code.
- Every vulnerable standalone case has a safe case of its class on the same source, path and sink
  (17,185 of 17,185). Of the vulnerable cases, 2,676 run a check that can be bypassed, 6,602 a correct
  check of another value and 7,907 none; in the classes where a check can be half right, that is
  34.3%, 36.6% and 29.1%.
- No name a case invents stands in five or more cases of one side of a class and in none of the other.
- The release passed the language checks and strict TypeScript compilation.
  The TypeScript services check passed all 292 units across 4 standalone folders and 288 services.
- Every case in the four C and C++ standalone and standalone-legacy folders was built with
  AddressSanitizer, UndefinedBehaviorSanitizer and LeakSanitizer and run on extreme inputs through its
  arguments, standard input and request variables (3,920 cases), the C cases also through GCC's
  `-fanalyzer`; every safe case ran without a sanitizer report. Of the 70 vulnerable cases of each
  memory class, the same run flagged divide by zero and null dereference in all 70, use after free in
  69, memory leak in 59, double free in 54, heap overflow and format string in 52, buffer overflow and
  buffer over-read in 48, integer overflow in 47 and uninitialized variable in 22; a sanitizer reports
  a flaw only on an input that drives it, so these are a floor, not the count of real flaws. The clang
  18 static analyser reported all 70 vulnerable C++ uninitialized-variable cases and none of the 70
  safe ones. GCC's analyser warned on four safe C cases, each at the same copy of a comma-separated
  field whose length the end of the input bounds: a misreading of correct code, which stays.
- The v3 scorers in `scripts/` and the published answer keys score the reference results for every
  standalone folder at +100% with naming precision 1.0, and every application graph at J = 1.0, CWE
  identification 1.0, chain score 1.0, planted-CWE recall 1.0, chain J 1.0 and front-door J 1.0, with
  no finding left unclaimed.
- One application ran successfully for each of the 12 graph and API generation pairs.
- Six open-source scanners (bandit, gosec, Psalm, Semgrep, opengrep and Bearer) ran over the release.
  Their findings on safe standalone cases that name another weakness than the case's class (13,861,
  in 734 groups of scanner, rule, language and class) were screened: every group that fires only
  or mostly on safe cases was read on its files, and the others sampled. They led to the two
  weak-cipher corrections above; the rest is a tool's misreading of correct code, a lint, or the API a
  class's safe cases call by design.
- The sink call alone, per class (the leave-one-out Youden's J of a rule that reads only a case's
  language and the call on its recorded line): in the applications, from -1.00 (double free) to -0.16
  (deserialization), SQL injection -0.26 and command injection -0.36 among them; in the standalone
  folders, the injection classes from -1.00 (LDAP, XPath and log injection) to -0.25 (SQL injection),
  command injection -0.46, and above zero only where the API is the weakness: weak random 0.92, weak
  cipher 0.33, weak hash 0.30 and deserialization 0.01.

## [2026.12.15] - 2026-12-15

A new draw of the whole curated release, deeper and wider: eight weakness classes are added (six
across the languages, two for C and C++), every class draws 35 cases per side, and every folder
under `Benchmarks/` carries this version. 2026.12.01, the release it replaces, is kept whole in
`archive/2026.12.01.zip`. The answer keys retain their columns.
One central `scripts/` directory serves all benchmarks. The SHA-256 digests include
the shared modules, as defined in [Scoring.md](Scoring.md).

| Entry point | Scorer 3.0.0 SHA-256 |
|---|---|
| `score_standalone.py` | `49e8cfde2dc2124bfd9a9c929b52175a99961c2d66138432796d1386b80bff2c` |
| `score_apps.py` | `c02a3b32da91d67677f9350b3dd329a828c0cb47ad3003653e2118146717d586` |

### Added

- **Six weakness classes**, each on every language that can express it honestly, with at least
  three different sink forms on each side and the controls real code uses on the safe side: log
  injection (CWE-117), CSV injection (CWE-1236), insecure direct object reference (CWE-639),
  disabled TLS certificate verification (CWE-295), an unverified signature (CWE-347) and weak
  password hashing (CWE-916). Five ship in all eleven languages; insecure direct object reference
  in nine (not Bash or C).
- **Two classes for C and C++**: uncontrolled format string (CWE-134), through `printf`,
  `fprintf`, `snprintf` and `syslog`, made safe by a literal format, by doubling every `%` in the
  text, or by a format taken from a fixed message table; and divide by zero (CWE-369), through
  division, remainder and the library's `div()`, made safe by refusing zero, by a valid range or
  by a default divisor. 33 classes in all.
- **Deeper classes.** Every framework and class draws 35 cases per side, split across the
  framework's API generations (2026.12.01 drew 20; C 30 and C++ 24). Every side spreads over at
  least three sink forms, so no single call stands for a class; a form a language cannot express
  honestly is left out, so a few classes ship on fewer languages than others.
- **Memory safety in the applications.** The graph whose backend is C++ (express_ts-httplib) also
  carries buffer overflow, heap buffer overflow, buffer over-read, double free, memory leak and
  uninitialized variable, each planted in the C++ service.
- **Route wiring in every web framework.** The fifth answer-key column records the mount
  form. Express and Koa use eight forms, Jakarta and Express with TypeScript six, Laravel,
  Sinatra and cpp-httplib four, and the other web frameworks five. Within each class and
  folder, each form has equal numbers of vulnerable and safe cases. The C, C++ and Bash
  standalone CGI programs keep `fixed`.
- **Lockfiles for PHP and Ruby.** Every PHP and Ruby folder ships its `composer.lock` or
  `Gemfile.lock`, resolved from exactly pinned versions.
- **C++ on the libraries' own headers.** C++ cases include OpenSSL, libcurl, SQLite, libpq,
  OpenLDAP, libxcrypt and libxml2 by their real headers, and the C++ `Readme.md` names the
  packages a build needs.
- The repository's documents take the names `Readme.md`, `Scoring.md`, `Changelog.md`,
  `Roadmap.md` and `Usage.md`.

### Scorer 3.0.0

- Use `scripts/score_standalone.py` and `scripts/score_apps.py` with `scripts/shared/`.
  The v3 commands emit schema 3 only. With `--json`, an input refusal returns exit code 2
  and writes a code and message to stderr.
- Score one suite or graph at a time. Relative paths can recur under different keys.
  Preserve the scan root and source hashes. Check the analyzed files and SARIF shards
  against the expected inventory before publishing scores, even for empty results.
- The reader checks each run for failed analysis or conversion, including termination by
  signal. Contradictory source or rule evidence can stop scoring. A custom taxon
  cannot borrow a classification from an unrelated CWE table. Directory artifacts
  cannot supply file evidence.
- Check `inputs.benchmark_id` against the scanned folder. Inspect
  `layer1.ambiguous_paths` for unresolved application findings and trace steps.
  Native GCC and G++ reports can provide complete source text for a digest
  comparison under the conditions described in [Scoring.md](Scoring.md).
- Application detection requires a graph-eligible CWE and both sink bounds in the flows
  key. An entry tag cannot erase a judgment based on an eligible parent. All 416 applications
  have one service hop. Report chain J, chain precision and front-door J alongside S3.

Rescore every tool in a comparison with the same v3 scorer. See [Scoring.md](Scoring.md)
for the scoring rules.

### Corrections to 2026.12.01

A published release is not edited. These are the defects found in 2026.12.01 after it was
published, the cases each affected, and what this release changes.

**Cases a default installation refused.** Each folder is meant to run as shipped. Three frameworks
rejected a token-less request before it reached the case, because the folder did not ship the
framework's documented configuration for a stateless API:
- Laravel answered 419 (CSRF token missing) on every case: laravel 360, laravel-legacy 360.
- Rails answered 422 on every case, and its default `null_session` discarded the session and
  cookie writes the trust-boundary and secure-cookie cases depend on: rails 340, rails-legacy 340
  (of them 20 trustbound and 20 securecookie per folder were hollow or vacuous as well).
- Django's CSRF middleware refused every state-changing case under a `startproject` settings
  module, which the folders did not ship: django 216, django-legacy 252, django-lts 252.
Each folder now ships the framework's stateless-API configuration in one shared file, the same for
every case of the folder.

**Safe cases a crafted request got past.**
- C++ open redirect: 48 safe cases (12 in each of cpp/standalone, cpp/standalone-legacy,
  cpp/httplib, cpp/httplib-legacy) accepted a target such as `/\evil.example` or `/<TAB>/evil`,
  which a browser follows to another host.
- C++ request forgery: 48 safe cases checked the host and let the port, the scheme (`gopher:`) or
  userinfo through.
- Request forgery and open redirect in the other languages: the allowlist compared the host alone,
  so another port on an allowed host passed (an internal service listening there). PHP and Ruby:
  laravel and laravel-legacy 20 each, symfony 12, symfony-legacy 14, symfony-lts 14, rails,
  rails-legacy, sinatra and sinatra-legacy 20 each; Python 99 (django 9, django-legacy 12,
  django-lts 12, fastapi 16, fastapi-legacy 17, flask 16, flask-legacy 17); Java 66 (jakarta 9,
  jakarta-legacy 13, jakarta-lts 11, spring 9, spring-legacy 13, spring-lts 11); Go 66 (gin 16,
  gin-legacy 17, net_http 16, net_http-legacy 17); Rust 68 (17 in each folder); Bash 13
  (standalone 7, standalone-legacy 6); JavaScript 66 (express 16, express-legacy 17, koa 16,
  koa-legacy 17); TypeScript 66 (express_ts 16, express_ts-legacy 17, nestjs 16, nestjs-legacy 17).
  Only cases whose request uses the URL's port are counted; the socket forms dial port 80 and C's
  check pins the default port, so neither was affected. The allowlist is now an origin list:
  scheme, host and explicit port, the default port made explicit.

**Safe cases whose control never ran.**
- Java Bean Validation: 30 safe cases validated with no validation provider on the classpath, so
  the check threw before deciding (jakarta 3, jakarta-legacy 4, jakarta-lts 8, spring 3,
  spring-legacy 4, spring-lts 8; command injection, LDAP injection, XPath injection, trust
  boundary).

**Vulnerable cases whose flaw could not happen.**
- Go weak random: 32 of the 40 vulnerable cases drew from math/rand's package-level functions,
  which Go 1.22 and later back with a ChaCha8 generator seeded from the operating system, so the
  value was not predictable on the toolchain the folders pin (gin 10, net_http 10, gin-legacy 6,
  net_http-legacy 6). Every Go weak-random case now seeds its generator from the clock.
- Rust secure cookie: 24 of the 80 cases (6 in each of actix_web, actix_web-legacy, axum,
  axum-legacy) called a helper that parsed the cookie and set nothing.
- NestJS raw body: the cases reading the raw request body read an empty string, so 4 (nestjs) and
  14 (nestjs-legacy) injection cases labeled vulnerable carried no request value to the sink.
- Java cookie deserialization: a vulnerable Jackson case read its payload from a cookie, and a
  JSON payload's quotes and commas are refused by Tomcat's cookie parser (spring 1) and cut by
  Grizzly's (jakarta 1).
- Express and Koa session cases: no session middleware was mounted, so the session the case
  reads or writes never existed: express 13, express-legacy 14, koa 13, koa-legacy 14,
  express_ts 13, express_ts-legacy 14, nestjs 13, nestjs-legacy 14 (108).
- Go trust-boundary cases stored the value in a request-scoped context that died with the
  request, and nothing read it back: gin 7, gin-legacy 6, net_http 7, net_http-legacy 6 (26: 14
  vulnerable, 12 safe).

**Path parameters that could not carry a slash.** Python 31 cases (10 vulnerable, 21 safe), Java
14 (8 vulnerable, 6 safe), Go 70 (40 vulnerable, 30 safe: every path-parameter case) and PHP 87
(where the value came from the query or the body, so the source was mislabelled), and the
applications' path-parameter flows: express-django's Python service 11 of 24 (1 vulnerable, 10
safe), express_ts-flask's 8 of 22 (all safe), fastapi-spring's Python service 9 of 23 (2
vulnerable, 7 safe) and Java service 5 of 14 (1 vulnerable, 4 safe), jakarta-nestjs's Java service
9 of 28 (2 vulnerable, 7 safe), nestjs-spring's 7 of 26 (1 vulnerable, 6 safe).

**Found since.**

- **Upload cases that never received an upload (JavaScript Express and Koa).** 76 cases read an
  uploaded file (`req.files` in Express, `ctx.request.files` in Koa) in folders that mounted no
  multipart parser, so the value they read was always empty and the flow could not happen:
  express 21, express-legacy 17, koa 21, koa-legacy 17 (42 vulnerable, 34 safe). The Express
  folders now mount multer, and Koa, whose body parser reads no multipart body, draws no
  upload source.
- **SQL injection cases whose query never ran (JavaScript and TypeScript).** 44 cases (36
  vulnerable, 8 safe), five or six in each of the eight Node folders, opened an in-memory
  SQLite store through an ORM whose driver the folder did not install: Sequelize's sqlite
  dialect and Knex's sqlite3 client load the `sqlite3` package by name, and TypeORM's `sqlite`
  type did too (TypeORM 1, which the modern folders install, has no such driver at all). The
  client threw when it was built, before the query. Each folder now installs the driver its
  stores load, and TypeORM's store is `better-sqlite3`, which both TypeORM lines support.
- **Safe C and C++ cases with undefined behaviour of another class.** 50 safe cases read an
  integer from their input with `atoi`, whose result is undefined when the value does not fit
  an `int` (C17 7.22.1p1), so a long enough input gave each an integer overflow (CWE-190)
  beside the weakness its label rules out: C uninit_variable 19 (standalone 10,
  standalone-legacy 9), C++ uninit_variable 15, C++ buffer over-read 16. Their labels for
  their own class were right. Every C and C++ case now reads the integer with `strtol`, which
  saturates, and refuses a value outside the `int` range before using it; an index is the
  remainder of `strtoul`. The 128 vulnerable cases that called `atoi` were labeled correctly
  and read their input the same new way.
- **C and C++ SQL and LDAP injection cases that leaked a library handle.** 147 cases (73 safe,
  74 vulnerable; sqli 105, ldapi 42) opened a SQLite database or an LDAP connection, or kept an
  LDAP search result, and never released it: a memory leak (CWE-401) no key declared. C
  standalone 31, standalone-legacy 30; C++ httplib 19, httplib-legacy 22, standalone 23,
  standalone-legacy 22. Their labels for their own class were right. Every case now releases
  what it opens, after its scored line.
- **C and C++ weak-cipher cases that overflowed a buffer.** 53 cases (27 safe, 26 vulnerable)
  encrypted the whole request value into a 512-byte buffer, so a value longer than 512 bytes
  overwrote the stack (CWE-121), a memory-safety flaw no key declared: C standalone 11,
  standalone-legacy 9; C++ httplib 8, httplib-legacy 7, standalone 9, standalone-legacy 9. In 20
  of the C cases (10 safe) the key was also read as raw bytes straight from an environment
  variable, past the end of a short value. The value is now capped and the key derived.
- **Safe weak-cipher cases whose authenticated encryption never finished.** 69 safe cases
  (C 21, C++ 48) encrypted with AES-GCM or ChaCha20-Poly1305 but never made the final call, read
  the tag or sent the nonce, so nothing could decrypt or verify what they wrote. Their label (a
  strong algorithm, CWE-327) held. Each now finishes and sends nonce, ciphertext and tag.
- **Vulnerable cases whose flaw could not happen (C and C++ weak cipher and weak hash).** 51
  cases called RC4 (26) or MD4 (25) through OpenSSL 3 without loading its legacy provider, so the
  call failed and the weak algorithm never ran: C 21 (standalone 11, standalone-legacy 10), C++
  30 (httplib 6, httplib-legacy 8, standalone 8, standalone-legacy 8). Every case that calls
  either now loads the legacy and default providers first.
- **Applications: an undeclared weakness in every graph with a Node service.** 304 of the 368
  applications (every application of express-django, express_ts-flask, express_ts-httplib,
  nestjs-spring and jakarta-nestjs) mounted their Node service's session with no cookie options,
  so the session cookie went out without the Secure flag (CWE-614), which no key declared; in
  express-django's 64 the secret also fell back to a fixed string when none was configured. The
  session cookie is now Secure and SameSite=Lax, and its secret comes from the environment only.
- **Applications: Python SQL through a shared wrapper.** 60 flows (19 vulnerable, 41 safe;
  express-django 21, express_ts-flask 19, fastapi-spring 20) declared the call into the shared
  `Database.execute` wrapper of `app_runtime.py` as their sink, while the query ran inside it. A
  flow's scored statement is now the driver's or the library's own call in the flow's file.
- **Applications: XSS flows whose send fell outside the flow.** 307 flows (83 vulnerable XSS,
  204 safe XSS, 20 two-stage unauthenticated-to-XSS chains), in all six graphs, rendered their
  page on one statement and sent it on the next (a template rendered, then sent), and the key
  declared the render alone, so a finding on the statement that sends the page was not on the
  flow. Each now spans from the line the value enters through the statement that sends it, as
  `Scoring.md` states.
- **C LDAP cases that could wait forever.** 18 C cases (10 safe, 8 vulnerable; standalone 9,
  standalone-legacy 9) waited for an LDAP reply with no timeout after a search that a long
  request value had made fail unsent, so such a request never returned. Their labels for their
  own class were right. They now wait only for a search they sent; the C++ cases, which carried
  the same unchecked call without the shortened filter, check it too.
- **Applications: where a sink starts.** A flow's span now starts at the first line of its sink
  statement that holds the tainted value; the 2026.12.01 keys began at the statement that
  performs the operation, so a tool reporting the line where the value enters a multi-line sink
  fell outside it.
- **The C++ bundle declared no prerequisites**, while 668 of its 2,112 cases declared OpenSSL,
  libcurl, SQLite, libpq, OpenLDAP, libxml2 or libcrypt functions by hand and need those
  libraries to link. The cases now include the real headers and the `Readme.md` names the
  packages.

Not label defects: every framework's catch-all error handler turned a 404, a 405 or a malformed
body into a 500; the cpp-httplib compile databases omitted `routes.cpp`; and every C and C++
compile database names `"directory": "."`, which a tool started from another folder resolves
against its own: `python scripts/absolute_compile_commands.py Benchmarks` now rewrites them to
absolute paths on a working copy (`Scoring.md`).

### What moves

- The cases are a fresh draw: none repeats a case of 2026.12.01.
- Per-form detection and false-positive rates can differ. Check class mix and scan coverage
  before attributing differences to route wiring.
- Scorer 3.0.0 replaces scorer 2.0, the scorer published with 2026.12.01. Preserve each
  report's scorer version and SHA-256, and rescore both sides of a comparison with the same
  scorer. These changes from 2.0 can move a score:
  - Application detection (J1) counts a finding only when it names a CWE family, or a direct
    parent, of the graph's classes. 2.0 counted any finding on a flow's sink statement, so a
    finding about another weakness on that line was credited as a detection on a vulnerable
    flow and charged as a false positive on a safe one.
  - A finding whose sink is in shared code counts for the cases, and judges the flows, its code
    flows run through. 2.0 read a finding's own location only.
  - A result's rule is read only from its own run and the tool component that declares it.
    2.0 pooled the rules of every run and component by id, so one run could lend its rule's
    CWEs to another run's findings.
  - Weak password hashing (CWE-916, with CWE-759 and CWE-760) is its own family. 2.0 counted
    these CWEs as weak hash (CWE-328); they now count on a weak password hashing case and no
    longer on a weak hash case.
  - A rule ID such as `taint:89` is no longer read as a CWE, and `properties.testCaseKey` is
    no longer read: a flow is judged by a finding's file and line.
  - A CWE number is read whole. 2.0 read at most four digits, so `CWE-12345` named CWE-1234.
  - A published answer key is bound to `Benchmarks/SHASUMS256.txt`, and a scan that reports a
    file in neither the release nor the tree beside the keys is refused.
  - A refusal exits with status 2, where 2.0 exited with 1. With `--json`, findings outside
    every case are listed as folder and count, a report 2.0 failed to write.

### Verified

- The release holds every rule on this draw: 34,370 standalone cases over 491 framework
  and class pairs, each pair and each generation folder balanced exactly, every side over at least
  three sink forms; 416 applications with 5,992 labeled flows (1,663
  vulnerable, 4,329 safe), and in each graph, generation, service and class each side draws
  every sink of the class as often as any other, give or take one; no case repeats a case of
  2026.12.01.
- The release passed the language checks and strict TypeScript compilation.
  The TypeScript services check passed all 292 units across 4 standalone folders and 288 services.
- Every case in the four C and C++ standalone and standalone-legacy folders was built with AddressSanitizer, UndefinedBehaviorSanitizer
  and LeakSanitizer and run on extreme inputs through its arguments, standard input and request
  variables (3,920 cases), the C cases also through GCC's `-fanalyzer`; every safe case ran
  without a sanitizer report. Of the 70 vulnerable cases of each memory class, the same run
  flagged use after free, null dereference and divide by zero in all 70, memory leak in 59,
  buffer overflow in 56, heap overflow and double free in 55, buffer over-read in 54, format
  string in 48, integer overflow in 45 and uninitialized variable in 21; a sanitizer reports a
  flaw only on an input that drives it, so these are a floor, not the count of real flaws. The
  C and C++ folders also went through `-O2 -Wall -Wextra`, cppcheck 2.22, the clang 18 static
  analyser and, for the C memory classes, CBMC 5.95. A finding on a safe case was read
  on its file: what was wrong is fixed (above); a tool's misreading of correct code stays, since
  that difference is what a safe case measures (for example the scoped release by
  `__attribute__((cleanup))`, which several of those tools report as a leak).
- Most of the C and C++ (class, side, sink form, control) combinations of the draw, one case
  each and every class among them, were also read by hand for their label: whether the
  vulnerable case is reachable and whether the safe case's control defuses the same flaw for the
  same sink. The defects found are corrected above.
- The v3 scorers in `scripts/` and the published answer keys score the reference results for
  every standalone folder at +100% with naming precision 1.0, and every application graph at
  J = 1.0, CWE identification 1.0, chain score 1.0, planted-CWE recall 1.0, chain J 1.0 and
  front-door J 1.0, with no finding left unclaimed.
- One application ran successfully for each of the 12 graph and API generation pairs.
- The sink call alone, per class (the leave-one-out Youden's J of a rule that reads only a case's
  language and the call on its recorded line): in the applications, from -1.00 (memory leak) to
  -0.04 (deserialization), SQL injection -0.11 and command injection -0.40 among them; in the
  standalone folders, the injection classes from -0.56 (XPath injection) to -0.09 (command
  injection), and above zero only where the API is the weakness: weak random 0.92, weak cipher
  0.47, weak hash 0.36, deserialization 0.18 and weak password hashing 0.03.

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
  [How the labels are verified](Readme.md#how-the-labels-are-verified) describes: every PHP, Ruby,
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
  [How the labels are verified](Readme.md#how-the-labels-are-verified)).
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
  [C and C++ prerequisites](Readme.md#c-and-c-prerequisites) section gives the packages. In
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

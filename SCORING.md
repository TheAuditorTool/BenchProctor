# How BenchProctor scores

Scorer version **2.0**: `scripts/score_sarif.py` for the standalone cases and
`scripts/score_apps.py` for the multi-service applications. Both use only the Python
standard library and print their version, what they scored and how, so any published
number can be reproduced from the tool version, the command, the SARIF file and the
scorer version.

The standalone cases and the applications are two benchmarks that ask different
questions in different units, so each has its own scorer and its own rules. They share
one thing: how a SARIF result is read.

## 1. Reading a SARIF result (both scorers)

**The CWEs a finding names** are every CWE its result carries:

- the rule id, when it names a CWE: `CWE-89`, `cwe-089`, `89` or `taint:89`. A rule's own
  number is not a CWE: `G306`, `B608` and `S2076` name none;
- the result's and its rule's `properties`, under a CWE key (`cwe`, `cweId`, `cwe-id`) or in
  `tags` that say CWE (`external/cwe/cwe-089`, `CWE-89: SQL Injection`); a bare number among
  tags is not read as a CWE;
- the result's `taxa` and its rule's `relationships`, when they point into a taxonomy named
  CWE. Another taxonomy's numbers are not CWEs: CAPEC-66 is an attack pattern, not CWE-66.

A result that names several CWEs names all of them.

**Which results are findings.** A result is a finding unless SARIF says it is not: a result
whose `kind` is `pass`, `notApplicable` or `informational` (the tool found no problem); a
suppressed result (a suppression whose `status` is `accepted`, or has no status; one that is
`underReview` or `rejected` leaves the result standing); a baseline result the scan no longer
finds (`baselineState` `absent`). A result with no `kind` is a `fail`, a finding.

**Paths** are compared after normalizing separators (`\` and `/`), `file:` URIs and percent
escapes, by whole path segments.

## 2. CWE families

A tool may name a narrower form of a weakness than the one a case is labelled with: a case
labelled CWE-79 (cross-site scripting) is found by a finding naming CWE-83 (script in
attributes). Each class therefore has a **family**: its CWE and the descendants in MITRE's
Research Concepts view (view 1000, ChildOf) that name the same weakness more narrowly. A
descendant reached through a different weakness is not a member, and neither is a parent.
The families are disjoint.

| Class | CWE | Family | Not members (why) |
|---|---|---|---|
| pathtraver | 22 | 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40 | 73 (external control of a path, the tainted input not the traversal); 99 (resource injection, a different resolution) |
| cmdi | 78 | 78 | |
| xss | 79 | 79, 80, 81, 82, 83, 84, 85, 86, 87 | |
| sqli | 89 | 89, 564 | |
| ldapi | 90 | 90 | |
| codeinj | 94 | 94, 95, 96, 97, 1336 | |
| buffer_overflow | 121 | 121 | |
| heap_buffer_overflow | 122 | 122 | |
| buffer_overread | 126 | 126 | |
| intoverflow | 190 | 190, 680 | |
| weakcipher | 327 | 327, 780, 1240 | 328 and its descendants (weak hash, its own class); 325 (a missing step, not an algorithm); 326 (inadequate encryption strength, a sibling, not a broken algorithm) |
| weakhash | 328 | 328, 759, 760, 916 | |
| weakrand | 330 | 330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 1241 | 6 (a session-id length setting); 344 and its descendants (invariant values: hard-coded credentials, nonce reuse, fixed addresses, insecure defaults); 1204 and 329 (initialization vectors) |
| memory_leak | 401 | 401 | |
| double_free | 415 | 415 | |
| use_after_free | 416 | 416 | |
| uninit_variable | 457 | 457 | |
| null_deref | 476 | 476 | |
| trustbound | 501 | 501 | |
| deserial | 502 | 502 | |
| redirect | 601 | 601 | |
| xxe | 611 | 611 | 776 and 827 (XML entity expansion and DTD control: parser-resource and document-type weaknesses, not external entity resolution) |
| securecookie | 614 | 614 | |
| xpathi | 643 | 643 | |
| ssrf | 918 | 918 | |

The applications' front doors have their own families:

| Front door | CWE | Family | Not members (why) |
|---|---|---|---|
| missing authentication | 306 | 306, 288, 425 | 1299 (hardware interfaces); 322 (key exchange) |
| missing input validation | 20 | 20, 179, 180, 181, 1284, 1285, 1286, 1287, 1288, 1289 | 606, 129, 781 (loop and index checks); 112 (XML schemas); 622 (function hooks); 647 (authorization on URL paths); 1173 and its descendants (validation-framework settings) |

A finding **names** a class when its CWEs include a member of the class's family.

## 3. Standalone cases (`score_sarif.py`)

- **Unit:** a case, named by its file (`BenchmarkTest00042.java`,
  `benchmark_test_00042.go`) or by the directory a framework routes one case into
  (`app/api/benchmark_test_00042/route.ts`, `benchmark_test_00042/Dockerfile`).
- **Detected:** a finding on the case's file names the case's CWE family. With
  `--match-mode filename` any finding on the file counts; that rewards over-flagging, so use
  it only for a tool that emits no CWE.
- **Score:** Youden's J = TPR - FPR, averaged per category (each class weighs the same) and
  flat (each case weighs the same). Flagging everything or nothing scores 0.
- **Beside the score, never in it: naming precision**, over the detected vulnerable cases,
  the mean of 1.0 for a finding that names the case's class and no other class, and 1/k for
  one that names k classes with the right one among them (a CWE outside every family, such as
  CWE-943 or CWE-116, does not count as a class). A tool that tags every rule with every CWE
  detects as often as one that names one CWE; this number tells them apart. It changes no
  score.
- **Beside the score, never in it: the mount forms.** The answer key's fifth column names how
  each case is wired into its folder's router (`express.router_module`, `express.route_table`,
  ...; `fixed` where a framework wires every case one way). For a folder with more than one
  form the report gives the detection and false-positive rates per form, so a tool that does not
  follow one way of wiring shows it there instead of inside the score.
- **Scope:** `--categories` and `--skip-categories` score only the classes a tool attempts,
  and the report names what was left out.
- **One folder per SARIF:** test names restart in every folder, so a SARIF that reaches the
  answer key's cases under two different folders (a scan of a whole language at once) is
  refused. One folder written two ways (an absolute and a relative path) is one folder.
- **Every finding is accounted:** the report prints the SARIF results read, the findings after
  the no-problem filter, how many landed on a case the key names and how many on none (by the
  folder they were under), and how many on a case but naming another class. A SARIF with
  findings but none on any of the key's cases is refused rather than scored 0, so a mis-scan is
  not mistaken for a tool that finds nothing.
- **A one-sided category** (all vulnerable or all safe) has no defined TPR or FPR; it is shown
  as n/a and left out of the macro average, with a note, rather than folded in as a 0.
- **Self-check:** `python score_sarif.py --selftest` runs the built-in checks.

## 4. Applications (`score_apps.py`)

The score is a triple, `(J1, A2, S3)`, never averaged into one number. Every denominator
below is the answer key's: an application the tool cannot judge counts 0 in S3 and in
planted-CWE recall and never drops out, so two tools' numbers are over the same applications.

**Layer 1, flow judgment (J1).**

- **Unit:** a declared flow: the primary flow, the planted weaknesses and the benign modules
  of every application, each with its file and its sink statement, from `line` to `line_end`.
  A key whose flow row has no line is refused, and so is one whose `line_end` is before its
  `line`; a key written before `line_end` existed (eleven columns) is read with each flow
  spanning its one line.
- **The sink statement** is the innermost statement or clause that holds the dangerous line,
  `line` its first line and `line_end` its last. Where the dangerous line begins its statement,
  that is its line, through the end of any block it opens (a Go `if err := ...; err != nil {`,
  a Python `with ... as fh:` and its body); a one-line statement spans its one line. Where it
  is inside a statement that begins above it, the statement opened above holds it: a struct or
  object literal's fields, a fluent chain's later calls and a call's continued arguments belong
  to the call. Where it begins a clause (`} catch (...) {`, `except`), the clause spans to its
  closing brace. A statement inside a lambda or closure body is its own statement, so the call
  that carries the lambda is not part of it.
- A finding judges a flow when its line (the `startLine` of its primary location) is inside
  the flow's sink statement on the flow's file, or when it is on the flow's file carrying the
  flow's key in `properties.testCaseKey`, which spares the line and never the file. A finding
  without a file, or without both a line and a key, judges no flow.
- A finding on two flows' sink statements judges the one whose statement starts nearer, the
  first declared of two that start together, so neither the key's row order nor the SARIF's
  result order moves a judgment. Two flows of one file whose statements share or touch a line
  are reported as ambiguous when the key loads.
- Each flow is judged at most once. A second finding on it is a duplicate; a finding on no
  declared flow is unclaimed. Both are reported, the unclaimed ones by what they landed on: a
  benign module away from its declared line, a vulnerable flow's file away from its line, other
  source in an application, dependency and container files, outside every application. Neither
  is a false positive: a tool that flags safe code is charged on the benign modules, which are
  declared flows, and a finding on a file the key does not score (a Dockerfile, a lockfile, a
  dependency advisory) is no judgment on anything the key declares. Specificity is therefore
  measured on the declared benign modules, not on every line of the application; the unclaimed
  counts beside J1 are where the rest of a tool's noise shows, and a reader comparing tools
  should read them together.
- **Score:** Youden's J over the flows, in the form `2 * balanced accuracy - 1`, which stays
  defined for an application whose flows are all vulnerable.

**Layer 2, CWE identification (A2).** Over the flows the tool judged correctly, the findings
that judged each one, read as the union of every CWE they carry, score 1.0 when they name the
flow's CWE (its family), 0.5 when they name instead one of the flow CWE's parents in view 1000,
and 0 otherwise; A2 is the mean, or n/a when the tool judged no flow correctly. The parents are
read off the "Related Weaknesses" column of MITRE's CWE list (ChildOf in view 1000); a CWE with
several parents in that view lists them all, and naming any one of them is naming a parent:

| CWE | Parents in view 1000 |
|---|---|
| 22 | 706 |
| 78 | 77 |
| 79 | 74 |
| 83 | 79 |
| 89 | 943 |
| 90 | 943 |
| 94 | 74, 913 |
| 121 | 787, 788 |
| 122 | 787, 788 |
| 126 | 125, 788 |
| 190 | 682 |
| 200 | 668 |
| 269 | 284 |
| 327 | 693 |
| 328 | 326, 327 |
| 330 | 693 |
| 401 | 772 |
| 415 | 666, 825, 1341 |
| 416 | 825 |
| 457 | 908 |
| 476 | 710, 754 |
| 501 | 664 |
| 502 | 913 |
| 601 | 610 |
| 611 | 610 |
| 614 | 319 |
| 639 | 863 |
| 643 | 91, 943 |
| 862 | 285 |
| 918 | 441 |

**Beside A2, never in it: naming precision**, over the flows whose findings named their
class, the mean of 1.0 for findings naming the flow's class and no other benchmark class and
1/k for findings naming k classes. A tool that tags every rule with every CWE scores the same
A2 as one that names one CWE; this number tells them apart.

**Layer 3, chain reconstruction (S3).** Over every application whose chain completes:

- `edge recall`: the share of the chain's service-to-service edges the tool followed, shown
  by an ordered pair of locations inside one finding's `codeFlow`, one in each service. A
  location is in a service when it is in the service's folder, so a hop through a module beside
  the service's main file counts. Naming both services in two unrelated findings is not
  following the edge.
- `entry bit`: 1 when a finding on the entry service's file (the chains CSV's `entry_file`)
  names the entry weakness (the entry CWE's family) and judged no declared flow, else 0. The
  weakness is a missing control with no single line, so any line of that file counts; a CWE
  tagged onto a sink finding does not.
- Each application is scored against its own attainable maximum:
  `S3 = edge recall x (1 + entry bit) / (1 + entry possible)`, where `entry possible` is 1 for
  an application whose front door's weakness is real and 0 for one with no front door. A
  perfect solve scores 1.0 on every application, with or without a front door, and S3 is the
  mean over the applications whose chain completes.
- An application whose own J1 is below 0.5 scores 0 and stays in the mean. The report says
  how many did.

**Beside the triple, never in it:**

- **planted-CWE recall**: of each application's planted weaknesses, how many a finding on the
  sink statement of the flow that plants it names, each found as a standalone case is, on its
  own file; the mean over every application that plants one, whether or not its chain completes or
  it has an edge at all, an application whose J1 is below 0.5 scoring 0 and staying in the
  mean;
- **chain J**: Youden's J over the chains, in the same form as J1. A tool claims a chain when its
  `codeFlows` cover every edge of it, entry to impact; following one edge of a blocked chain is a
  partial trace, counted beside, not a claim. Sensitivity is the share of completed chains the tool
  claimed, specificity the share of blocked chains it left unclaimed, J their sum minus 1. The
  blocked chains are byte-identical twins of completed ones that differ only in a control that
  holds, so this number is whether the tool read the control: a tool that claims every chain, or
  none, scores 0, so it cannot be farmed and has no floor. The four counts are printed with it;
- **chain precision**: claims on completed chains over every chain claim, the familiar form of the
  same question. A claim on a chain a control blocks is a false claim; it lowers chain J and chain
  precision, not S3, which measures recovery;
- **front-door J**: the same statistic over the front doors: the share of real entry weaknesses
  claimed on their entry file against the share of controlled front doors left silent, over every
  application that declares a front door, with its four counts (real doors claimed and missed,
  controlled doors claimed missing and left silent);
- **broken-sanitizer recall**, or n/a when no flow has a bypassable sanitizer.

**One service graph per SARIF:** a SARIF that reaches the answer key's files under two
folders (a scan of several graphs at once) is refused. Scan one graph's `applications/`
directory as one tree.

## 5. Every report names what it scored

Each report begins with the scorer and its version, the file name and SHA-256 of every
answer key and of the SARIF, and the tool name and version the SARIF declares. Both scorers
print the same report as JSON with `--json`.

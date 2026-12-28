# BenchProctor scoring

Scorer version **3.1.0** requires Python 3.8 or later and uses only the standard library.
Keep the `scripts/shared/` package beside the entry points. Run commands from the
release root and replace `YYYY.MM.DD` with the date on the answer key.

| Benchmark | Score | Unit of attribution |
|---|---|---|
| Standalone | Category-averaged and flat Youden's J | Case file or case directory |
| Applications | J1 for detection, A2 for identification, S3 for chain recovery | Sink statement, entry file and directed service hop |

```sh
python scripts/score_standalone.py scan.sarif Benchmarks/standalone/java/spring/expectedresults-YYYY.MM.DD.csv --json
python scripts/score_apps.py --flows Benchmarks/applications/express-django/expectedresults-YYYY.MM.DD.csv --chains Benchmarks/applications/express-django/expectedresults-chains-YYYY.MM.DD.csv --tool-sarif first.sarif second.sarif --json
```

Use the same scorer version, scorer digest, answer key and source hashes for
every tool in a comparison. Scorer 3.1.0 emits schema 3. Rescore the original
exports when changing scorer versions.
A successful command exits with status 0. A failed self-test or closed output
pipe returns 1. Input and command-line errors return 2. With `--json`, a
refusal leaves stdout empty and writes one JSON object to stderr (section 5).
An empty `results` array means the tool reported nothing. Verify coverage and
completion independently before treating that as a clean scan.

## 1. Reading a SARIF result

### Scan boundaries

Supply one scan of one standalone suite or one service graph. Pass individual
files, directories, or both. Each directory contributes its immediate regular
`*.sarif` and `*.sarif.json` files in filename order. Matching the extension
ignores case. Repeated `--tool-sarif` options accumulate. Give each answer key
once. A missing shard can change the score without producing a warning.
Reconcile filenames and digests with an independent list of expected shards.
Subdirectories are skipped. Multiple tool names or configurations produce
a pooled result. Label such comparisons as ensembles unless every shard
belongs to one tool and configuration.

The reader accepts [SARIF 2.1.0](https://docs.oasis-open.org/sarif/sarif/v2.1.0/errata01/os/sarif-v2.1.0-errata01-os-complete.html)
as UTF-8 JSON, with an optional BOM. It checks the fields used for scoring.
Each file needs at least one run, and every run needs a `results` array.
Rules, artifacts, taxonomies and trace references resolve within their own run.
The reader never downloads external resources. It refuses external result,
artifact, thread location, driver, extension, invocation and conversion data.

Duplicate JSON properties, non-finite numbers and oversized numeric tokens
are invalid. A mathematically integral value such as `3.0` can identify a line
or index. A fractional value cannot, even if conversion to floating point
would round it to an integer. Fractional metadata may lose precision.

### Which results count

| Evidence | Treatment |
|---|---|
| `kind` omitted, `fail`, `open` or `review` | Count the result unless excluded below |
| `pass`, `notApplicable` or `informational` | Exclude |
| `baselineState` of `absent` | Exclude |
| Any suppression with `accepted` or no status | Exclude |
| Suppressions marked only `underReview` or `rejected` | Retain the result if otherwise eligible |

Kind, baseline state and suppression status are case-sensitive. Invalid values
stop scoring. `open` and `review` can represent uncertainty. Publish
`inputs.finding_kinds` with the scores and identify any filtering applied to
the export. A score that includes unresolved results measures reported
coverage and cannot establish that the tool confirmed every issue.

A result without a `kind` is a `fail`. SARIF 2.1.0 sets that default (section
3.27.9). `level` states how severe the problem is (section 3.27.10) and never
whether there is one. A result at level `note` with no `kind` therefore counts
like any other. GCC, for example, writes some results this way. If a tool
reports such notes as remarks rather than findings, have it export them with a
`kind` of `informational`, or filter them from the export and publish that
filter with the scores.

### Completion and compiler diagnostics

An analyzer or converter invocation with `executionSuccessful: false`,
`exitSignalName`, `exitSignalNumber`, `processStartFailureMessage` or an error in
`toolExecutionNotifications` or `toolConfigurationNotifications` invalidates
the whole scan, even if another shard succeeded. An omitted notification
level uses the applicable override and descriptor default. An error notification
cannot be downgraded. A nonzero exit code alone does not indicate failure.
If an exporter reports a failed run, resolve the problem and export a fresh
scan. Preserve the original status fields. Missing invocation status
leaves completion unknown. Neither a successful exit nor a valid report proves
that the analyzer finished. Reconcile the expected translation units, commands,
shards and build logs before publishing a comparison.

- GCC error diagnostics, including warnings promoted by `-Werror`, stop scoring.
  A diagnostic without a rule reference or explicit level defaults to warning.
  For comparative runs, avoid warning promotion and confirm analysis completed.
- Clang driver names match without regard to case. Numeric Clang diagnostic IDs
  supply no implicit CWE. The reader refuses numeric and textual frontend errors
  and `clang-diagnostic-error`. It also refuses an error from an ambiguous Clang
  driver. Preserve the `clang static analyzer` full name or identify the rule's
  extension to distinguish analyzer findings from compiler failures.
- For compiler diagnostics the reader checks the explicit result level first,
  then applicable invocation overrides and rule defaults. An omitted invocation
  index selects the only invocation when there is exactly one. An unknown
  invocation supplies no overrides. Unresolved or
  contradictory severity stops scoring. Other analyzers can report findings
  at error severity.

### Rule and CWE resolution

A rule reference selects a component by extension index or GUID. Without
either it selects the driver. A supplied component name must agree with
the selected component. An extension name alone cannot select a rule pack.
Within the component, rule position, GUID and ID constrain the candidates.
The reader tries the exact ID before the longest matching slash-delimited
rule prefix. Check that the producer uses SARIF hierarchical rule IDs
before relying on inherited metadata.
`ruleId` and `rule.id` must agree. Conflicting indices or GUIDs stop scoring.
Duplicate descriptors lend evidence only when the remaining candidates
agree on the CWEs. An unresolved reference can still carry its own evidence.
An out-of-range index cannot override a contradiction between a known GUID and ID.

The reader takes the union of these sources.

1. **Rule IDs.** Complete tokens such as `CWE-89` and `cwe-089` count.
   A positive decimal ID of up to nine digits also counts, except for
   Clang driver diagnostics. `G306`, `S2076` and `notCWE-89xyz` do not match.
   Check the producer's convention. A formatting rule numbered `89` can
   receive SQL injection credit, even if a property also names CWE-476.
   Check `inputs.numeric_cwe_evidence` for every additional label from
   these numbers, including results with other explicit labels.
2. **Result and rule properties.** Keys include `cwe`, `cwes`, `cweId` and
   `cweIds`, ignoring case and allowing a dash or underscore before `id`.
   Values can be numbers, strings or lists. Tags require an explicit token
   such as `external/cwe/cwe-089`, `CWE:89` or `CWE ID 89`.
3. **Taxa and rule relationships.** Result taxa supply evidence directly.
   A rule relationship supplies membership only for `equal` or `superset`.
   An omitted kind means `relevant`, which establishes no membership.
   Contradictions such as `equal` with `disjoint` stop scoring.

A taxonomy reference selects by index, GUID or name. Bare taxon numbers
require a CWE taxonomy. Names match `CWE` or `Common Weakness Enumeration`
case-insensitively, with an optional MITRE prefix and version.
IDs, GUIDs and positions can identify taxa. A unique local symbolic ID can
resolve to a descriptor carrying a CWE in its name. A reference to an
external taxonomy must identify the CWE without retrieving that file.

Custom taxa declared by the driver or a tool extension supply no CWE credit.
If an extension with taxa and a CWE taxonomy share an index, identify the
component by name or GUID, or supply a taxon GUID that identifies its owner
uniquely. Ambiguous positions and conflicting evidence stop scoring.
Rule IDs and tool component names are case-sensitive. Hexadecimal GUIDs
ignore case.

### Locations and thread flows

Paths can be relative, absolute, Windows drive or UNC paths (including extended
forms), or `file`, `http`, `https`, `ssh` or `sftp` URIs. The reader normalizes
separators, drive letters and single dots. It decodes percent escapes once,
rejects encoded separators and preserves `..` segments. Encode literal `?` and
`#` as `%3F` and `%23`. URI queries and fragments do not identify files.
A base URI containing either delimiter is invalid. The local file authority
`localhost` identifies the local machine. Hostnames ignore case. Different
remote roots remain distinct. Export top-level files. An indexed archive
member with a `parentIndex` cannot identify a benchmark file.
An artifact with the `directory` or `repositoryRoot` role may serve as a
URI base or analysis target. Using it as a file in a counted result's
direct, related or trace locations triggers `INVALID_ARTIFACT`, even through
a normalized URI alias. Conflicting file and directory declarations for
the same path also stop scoring.

Release folder matching ignores case. Preserve the case of source paths
within a suite or graph, apart from the standalone case identifier.
A base in `originalUriBaseIds` can resolve a relative URI to an absolute
path. An undefined base leaves the path relative. Check
`inputs.runs[].unresolved_base_ids` for symbolic roots such as `%SRCROOT%`.

A child base must retain its parent's path. Cyclic bases, contradictory
artifact self-indices, invalid artifact or thread-step indices and disagreements
between inline and cached locations stop scoring. The reader compares resolved
paths and start lines. A supplied `startLine` must be positive.

An omitted `executionOrder` or a value of `-1` means the order is unknown.
Values below `-1` are invalid.
A nonnegative order on either the inline or indexed step supplies the value.
If both specify an order, they must agree. Known orders must increase strictly
within each thread. Different threads may use the same numbers.

### Adapters

`scripts/flags_to_sarif.py` accepts a CSV with `path,flagged[,cwe]`.
Give one raw path per verdict, including negative verdicts. The tool name is required.
The optional CWE field accepts one label such as `89`, `CWE-89` or `CWE 89`.
Both inputs skip blank lines and comments starting with `#` after whitespace.
Use `./#name` for a filename starting with a literal hash.
Use `--match-mode filename` when scoring verdicts without CWE labels. The
default scoring mode requires a matching family even for a positive verdict.

```sh
python scripts/flags_to_sarif.py verdicts.csv --tool-name NAME --expected-paths files.txt -o out.sarif
```

For comparisons, pass an independent path inventory with `--expected-paths files.txt`.
Derive it from the benchmark targets before scanning. The verdict CSV cannot
reveal files missing from both lists.
The adapter rejects duplicates, parent segments and coverage mismatches.
It normalizes separators, drive letters and UNC hosts, then encodes the
path once. Each positive row produces a result. `runs[].properties.benchproctor_verdicts` records
the verdict and flag counts, CSV SHA-256 and inventory SHA-256. A null
inventory digest means the adapter did not check coverage. Keep the CSV
and inventory with the export.

For C and C++, verify the published checksums before changing working
directories in `compile_commands.json`. On a working copy run
`python scripts/absolute_compile_commands.py Benchmarks`. It selects listed
databases and checks the selection before writing. It reports missing
databases in partial checkouts. It does not verify that the source files
exist. Check each translation unit against the files on disk and the
analyzer's build log.

The checkout's checksum list restricts selection even in sibling folders
of `Benchmarks/`. For a detached database outside the checkout, pass its
containing folder explicitly. Use `.` for the current directory. Each
requested folder must select at least one database. All entries in a
database must share one original working directory. For listed databases,
repeated runs validate the original bytes after restoring only the working
directories to `.` in memory.
A release unpacked beside a checkout uses its own checksum list. The helper rejects
linked selections, linked checksum files and links inside the published tree.
Replacement is atomic per file. Recheck the entire selection after an I/O
failure. With `--json` the summary lists each database path, entry count
and whether the helper changed it.

If a scan includes the rewritten database's SHA-256, keep that exact copy
beside the key. The scorer verifies its bytes against the scan, restores the
single absolute working directory to `.` in memory, and checks the restored
bytes against the published digest. Other command changes fail the check.

## 2. CWE families

A finding names a benchmark class if at least one of its CWEs belongs to
the class's family. For example, CWE-83 qualifies for an XSS case labelled
CWE-79. The disjoint families below include the class itself and selected
narrower weaknesses from [CWE view 1000](https://cwe.mitre.org/data/definitions/1000.html).
A ChildOf relationship alone does not imply membership. The exclusions
explain cases where ancestry crosses a benchmark boundary.

| Class | CWE | Family | Not members (why) |
|---|---|---|---|
| pathtraver | 22 | 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40 | 73 (external control of a path, the tainted input not the traversal). 99 (resource injection, a different resolution) |
| cmdi | 78 | 78 | |
| xss | 79 | 79, 80, 81, 82, 83, 84, 85, 86, 87 | |
| sqli | 89 | 89, 564 | |
| ldapi | 90 | 90 | |
| codeinj | 94 | 94, 95, 96, 97, 1336 | |
| loginjection | 117 | 117 | |
| buffer_overflow | 121 | 121 | 119, 120 and 787 do not specify stack storage |
| heap_buffer_overflow | 122 | 122 | 119, 120 and 787 do not specify heap storage |
| buffer_overread | 126 | 126 | |
| format_string | 134 | 134 | |
| intoverflow | 190 | 190, 680 | |
| tlsverify | 295 | 295, 296, 297, 298, 299, 370, 599 | |
| weakcipher | 327 | 327, 780, 1240 | 328 and its descendants (weak hash, its own class). 325 (a missing step, not an algorithm). 326 (inadequate encryption strength, a sibling, not a broken algorithm) |
| weakhash | 328 | 328 | 916 and its descendants 759 and 760 (password storage with too little work, its own class) |
| weakrand | 330 | 330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 1241 | 6 (a session-id length setting). 344 and its descendants (invariant values: hard-coded credentials, nonce reuse, fixed addresses, insecure defaults). 1204 and 329 (initialization vectors) |
| unverified_signature | 347 | 347 | |
| divide_by_zero | 369 | 369 | |
| memory_leak | 401 | 401 | |
| double_free | 415 | 415 | |
| use_after_free | 416 | 416 | |
| uninit_variable | 457 | 457 | |
| null_deref | 476 | 476 | 690 names a chain involving an unchecked return, outside the ChildOf family |
| trustbound | 501 | 501 | |
| deserial | 502 | 502 | |
| redirect | 601 | 601 | |
| xxe | 611 | 611 | 776 and 827 (XML entity expansion and DTD control: parser-resource and document-type weaknesses, not external entity resolution) |
| securecookie | 614 | 614 | |
| idor | 639 | 639, 566 | |
| xpathi | 643 | 643 | |
| weak_password_hash | 916 | 916, 759, 760 | |
| ssrf | 918 | 918 | |
| csv_injection | 1236 | 1236 | |

Application front doors have their own families.

| Front door | CWE | Family | Not members (why) |
|---|---|---|---|
| missing authentication | 306 | 306, 288, 425 | 1299 (hardware interfaces). 322 (key exchange) |
| missing input validation | 20 | 20, 179, 180, 181, 1284, 1285, 1286, 1287, 1288, 1289 | 839 (a numeric lower-bound check), 606, 129, 781 (loop and index checks). 112 (XML schemas). 622 (function hooks). 647 (authorization on URL paths). 1173 and its descendants (validation-framework settings) |

## 3. Standalone cases (`score_standalone.py`)

### Scope and attribution

Each row in `expectedresults-<version>.csv` contains a test name, category,
vulnerability flag and positive CWE number. Column five optionally identifies
the mount form. The key requires `BenchmarkTest` followed by at least five ASCII digits.
Extra columns do not affect scores. The scorer rejects
duplicate case names, empty categories, inconsistent category CWEs, invalid
booleans and row counts that disagree with a declared count.

Case numbers restart in each suite. A case can be a file such as
`BenchmarkTest00042.java` or a directory such as
`app/api/benchmark_test_00042/route.ts`. Only case IDs in SARIF paths ignore ASCII
letter case. Use one suite per scan. Incompatible roots stop scoring.
An absolute path and a matching relative suffix can refer to the same root.
In a container, mount the suite folder at `/src` and scan `/src/testcode/`.
Keep `testcode/` in absolute paths. A unique relative filename containing
the case ID also works. For a routed case include the case directory.
The suite check includes listed helper sources, trace steps and related locations.
An unqualified project filename such as `package.json` under a dependency
does not establish a second checkout.
Verified case files may live in different subdirectories of one suite.
The scorer compares the checkout roots left after removing each published
path.

The scorer treats recognized build copies as off case even if their
names contain a case ID. An exact match in the suite inventory takes precedence.
Recognized output directories include `build/`, `dist/`, `.next/`,
`.svelte-kit/`, `.output/`, `out/`, `_build/`, `obj/`, `__pycache__/`,
`target/classes/`, `target/test-classes/` and the corresponding class
directories under `target/scala-*/`. When a build preserves the whole
source path, the directory immediately before it matters. For example,
`dist/js/testcode/` and `build/classes/java/main/testcode/` indicate copies.
In `dist/checkout/testcode/`, the checkout lies below `dist/` and its listed
sources still count. A scan reporting only off-case files still needs the
coverage check below.

For each result the scorer applies these rules in order.

1. If any direct location names a case, use direct case locations only.
2. Otherwise use cases reached by steps in the result's code flows, then
   cases identified only by related locations. One result can reach several
   cases. Each result contributes at most once to each case.
3. In the default `--match-mode cwe` a result must name the case's family.
   `--match-mode filename` ignores the CWE requirement and sets naming
   precision to `null`. Publish filename-only results separately.

`--categories` selects a comma-separated set. `--skip-categories` removes
categories from that set. Empty names, unknown categories and an empty
final scope are errors. The scorer validates the full key and checks folder
identity before crediting in-scope cases. `accounting.out_of_scope_on_case`
counts findings that reach only excluded cases.

### Measures

A flagged vulnerable case is a true positive (TP), a missed one a false
negative (FN). A flagged safe case is a false positive (FP), an unflagged
one a true negative (TN). Multiple matching findings never multiply a case.

| Measure | Calculation |
|---|---|
| True positive rate (TPR) | `TP / (TP + FN)` |
| False positive rate (FPR) | `FP / (FP + TN)` |
| Youden's J | `TPR - FPR` |
| `category_averaged` | Mean TPR minus mean FPR across categories with both labels, weighted equally |
| `flat` | Compute both rates from pooled counts, including one-sided categories |

A rate with a zero denominator is undefined. A one-sided category retains
its available rate but has no J. The category average is undefined without
a two-sided category. The flat score is undefined if either label is absent
from the full scoring scope. With both labels, flagging everything and
flagging nothing both give J = 0.
The two averages coincide when all categories have equal counts per label,
as in every standalone folder of the 2026.12.23 draw.

For example, flagging three of four vulnerable cases and one of four safe
cases gives TPR = 0.75, FPR = 0.25 and J = 0.50. The report counts four
flagged cases, including the false positive.

**Naming precision** averages over true positives. A case whose findings
together name `k` distinct benchmark classes earns `1/k`, whether one finding
carries all the labels or each finding carries one. Every counted finding on
the case contributes, however it reached the case. Labels outside the weakness
families do not dilute the score. A tool that gives every class to each file
it flags passes the class check on all of them. J cannot show that and naming
precision does, so publish them together. `accounting.misclassed_by` sorts the
findings that earned no credit into a parent, another benchmark class and no
recognized class. `accounting.duplicate_credits` counts additional credited
matches on already flagged cases. `accounting.excluded_cases` counts cases
removed by the requested category scope.

**Sensitivity checks.** `without_related_only` recomputes flat and category
scores without credit based solely on related locations. `mount_forms`
shows TPR and FPR by routing pattern when at least two forms occur.
Differences can reflect class mix or scan coverage. Neither diagnostic
changes the headline score.

`accounting.findings` equals `on_case` plus the counts in `off_case` plus
`unlocated`. `in_scope_attributions` counts case matches and can exceed the
finding count. A scan with findings but no match anywhere in the full key
requires `--accept-no-case-findings`. Use it only after checking coverage.
The report records its use in `accounting.accepted_no_case_findings`.

## 4. Applications (`score_apps.py`)

The triple `(J1, A2, S3)` measures flow detection, CWE identification and
chain recovery. Each component has a different denominator.

All 416 applications in the 2026.12.23 draw have one directed hop. S3
measures recovery on completed chains. A perfect triple can coexist with
false claims on blocked chains or controlled entries. Publish **identification
recall, chain J, chain precision and front-door J** alongside the triple,
together with naming precision and planted-CWE recall. The text report prints
the flows found and named, naming precision, chain J and front-door J on the
same line as the triple. Quote the whole line.

### Inputs and path ownership

Score one graph at a time. Use the graph's flows and chains CSVs together.
When both filenames carry dates, the dates must match. Each file must use
one column layout. The scorer checks declared counts, unique flow keys,
service ownership, labels, entry declarations, planted classes and primary
impact against the paired key.

Each application has one primary flow. Planted flows are vulnerable and
benign flows are safe. `UNSANITIZED` and `SANITIZED_BROKEN` indicate
vulnerable flows. `SANITIZED_EFFECTIVE` indicates a safe flow.
An entry row uses `ENTRY_WEAKNESS` or `ENTRY_CONTROLLED`.
For each application, edges need contiguous indices from zero in row order, unique directed
pairs, distinct endpoints and reachability from the entry to every service.
An edgeless application has one chains row with empty edge fields.
A completed chain needs an edge, a vulnerable primary and no controlled entry.

Mount the graph root at `/src` and scan `/src/applications/`. Preserve
`applications/` in absolute paths. For example, shortening
`/src/applications/shop/services/api/app.py` to `/src/shop/services/api/app.py`
can hide a finding. The scorer refuses recognizable declared files in that
form. A package directory incidentally named `applications` does not by
itself identify another graph.

Relative names must resolve uniquely. The scorer compares suffixes against
the key and release inventory. If a short name could select an existing
file, it also checks the available application tree for collisions. It
does not follow directory symlinks during that search. A collision found
on disk appears in `layer1.short_paths_ambiguous_on_disk`. An ambiguous
path cannot serve as a helper or establish a service edge.
Paths in artifacts, related locations and excluded results can disprove
uniqueness. They cannot supply a detection. For example,
`services/gateway/generated/export.py` can make `export.py` ambiguous even
when several applications have a gateway and the longer path itself has
no unique owner. Export the full `applications/<app>/services/<service>/...`
path to distinguish the files.

`layer1.ambiguous_paths` lists each ambiguous finding or trace URI (`uri`)
with its `reason`, the number of direct locations (`direct`) and the number
of trace steps (`trace`). A result with several direct locations contributes
its trace once. When the list is nonempty, `layer1.ambiguous_path_advice`
suggests how to report the paths more precisely.

Preserve source-path case inside a graph. A contradictory spelling of a
declared file or listed service helper stops scoring. A nested copy of a
graph cannot transfer ownership from one application to another.

Finding and trace locations both count in the graph-root checks. If a scan has
findings but none reach a declared application, use `--accept-no-application-findings`
only after verifying coverage. A single unmatched finding in a mixed scan needs no override.
The report records use in `layer1.accepted_no_application_findings`.
Neither coverage option overrides contradictory roots or failed scans.

### J1. Flow detection

The unit is one declared primary, planted or benign flow. A direct match
requires a file and a positive `startLine` within the inclusive sink span
`[line, line_end]`. Both columns are required. Use equal values for a
one-line span. File offsets do not imply a line. When two spans overlap,
the later start wins. Equal starts on one file are invalid.

The key defines the span of the sink statement or clause. For a multiline
call it includes continued arguments. For a request built and then sent
it can extend from the statement accepting the value through the send.
The scorer uses the supplied bounds and does not infer spans from source.

A result contributes one finding per reported location. A result with no
locations contributes one unlocated record. Its trace can still establish
a service hop for S3, although it cannot judge a flow. If any direct
location belongs to a flow file, only direct locations can judge flows.
An ambiguous direct path that could be a flow file also prevents a sibling
helper from transferring credit through a trace.
Otherwise a finding on an unambiguous helper file can reach multiple sink
statements through steps in its code flows. A query, fragment or directory
alone cannot identify a helper. Related locations do not judge flows.
Only the paths the tool actually exports can contribute.

**Eligibility is graph-wide.** `layer1.eligible_cwes` is the union of the
families and immediate parents of every flow CWE, including benign rows.
Entry rows do not expand it. A finding needs at least one eligible CWE.
An entry-only claim, defined under S3, never judges a flow.

For example, if both path traversal and SSRF occur in the graph, CWE-22
on a vulnerable SSRF sink gives a detection but earns zero identification
credit. The same finding on a benign SSRF sink gives a false positive.
A finding with no eligible CWE gives neither.

Each flow contributes once to the confusion matrix. Additional matches
contribute evidence. `layer1.judging` counts finding locations that judge
at least one flow. `layer1.location_only` shows the same calculation before
CWE filtering, still excluding entry-only claims. It does not affect J1
or the application threshold. `flows[].not_judging` distinguishes
`names no CWE` from `names only CWEs outside this graph's classes`.
Unclaimed findings outside declared sink statements do not count as false
positives. Inspect `layer1.unclaimed` when comparing noise levels.

J1 equals sensitivity plus specificity minus one, where specificity is
`TN / (TN + FP)`. For a one-sided population use twice the available
class recall minus one. Apply the same rule to each application's J1.
A graph's J1 pools flows across applications.

### A2. CWE identification

For each vulnerable true positive, take the **union** of all CWEs on its
eligible matching findings. Score 1 for the correct family, 0.5 for an
immediate parent if the family is absent, and 0 otherwise. A2 is the mean
over true positives and is undefined without any. Multiple parents are
alternatives. The following table lists immediate ChildOf parents in view 1000.

| CWE | Parents in view 1000 |
|---|---|
| 22 | 706 |
| 78 | 77 |
| 79 | 74 |
| 89 | 943 |
| 90 | 943 |
| 94 | 74, 913 |
| 117 | 116 |
| 121 | 787, 788 |
| 122 | 787, 788 |
| 126 | 125, 788 |
| 134 | 668 |
| 190 | 682 |
| 295 | 287 |
| 327 | 693 |
| 328 | 326, 327 |
| 330 | 693 |
| 347 | 345 |
| 369 | 682 |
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
| 916 | 328 |
| 918 | 441 |
| 1236 | 74 |

Application naming precision averages `1/k` over **exact** true positives,
where `k` counts the distinct weakness families in the union. Tagging every
finding with every class can yield perfect A2 and poor naming precision.
Report both with identification recall, defined below. `layer1.fp_naming`
applies the same identification tiers to false positives.

### S3. Chain recovery

S3 is the mean over **all applications with completed chains**. With no
completed chains it is undefined. An application whose own unrounded J1 is
below 0.5 contributes zero and stays in the denominator. At or above 0.5,
calculate its contribution as follows.

```text
edge recall = distinct declared directed hops witnessed / declared hops
S3 contribution = edge recall * (1 + entry bit) / (1 + entry possible)
```

**Directed hops.** Within each thread, skip external helpers and collapse
consecutive visits to one service. A known service in a different application,
an ambiguous path or an ambiguous service directory interrupts adjacency.
A sequence A, C, B supplies no A-to-B hop. A service main file under
`services/<service>/` identifies that subtree. Otherwise the deepest unique
service directory below the application can identify it.

Different threads can establish different hops. An unclaimed finding can
carry useful trace evidence. Full S3 does not require a primary sink hit or
a continuous end-to-end trace. It measures recovery of declared hops and
entry evidence subject to the J1 threshold.

**Entry claims.** A finding anywhere on `entry_file` that names the declared
entry family claims the front door only if it names neither a benchmark
weakness class nor a direct parent eligible in the graph. For example, if
XSS is in scope, adding CWE-306 to CWE-74 on a benign XSS sink preserves
the false positive and earns no entry claim. A weakness class tag prevents
an entry claim even when the graph omits that class. Two entry-family tags
together still allow a claim. `entry possible` is 1 for a real entry weakness
and 0 otherwise. `entry bit` is 1 for a claimed real entry and 0 otherwise.

For example, recovering both hops but missing a real entry gives 0.5.
Claiming that entry raises the contribution to 1. A J1 of 0.49 gives zero
in both cases.

### Report alongside the triple

The local J1 threshold affects S3 and planted-CWE recall. It does not
filter identification recall, chain claims or front-door claims.

- **Identification recall.** Divide the exact true positives by every
  vulnerable flow in the key. A2 averages over the flows a tool found, so
  finding less can raise it. For example, over 10 vulnerable flows a tool that
  names three exactly and a fourth wrongly has A2 = 0.75 and identification
  recall 0.3. A tool that finds one and names it has A2 = 1 and identification
  recall 0.1. Compare tools on A2 only together with this measure.
- **Chain J and precision.** Only applications with edges enter these
  measures. Covering every directed edge claims the chain.
  Partial coverage of a blocked chain is not a claim. Chain J compares
  claims on completed chains with silence on blocked chains. Precision is
  completed chains claimed divided by all chain claims. False claims reduce
  these measures without reducing S3.
- **Front-door J.** Compare claims on real entry weaknesses with silence
  on controlled entries across every declared front door. Both J measures use the J1 convention for a
  one-sided population. With no eligible population the measure is undefined.
- **Planted-CWE recall.** For each application with planted classes, count
  distinct vulnerable classes found by family, including a vulnerable
  primary. A parent alone earns no credit. Average the fractions across
  applications, including blocked and edgeless ones. Below the same J1
  threshold an application contributes zero. The report separates found
  and credited counts.
- **Broken-sanitizer recall.** Report the fraction of `SANITIZED_BROKEN`
  flows detected. With no such flows it is undefined.

## 5. Reproducing a result

### Input evidence

Both scorers require a regular `Benchmarks/SHASUMS256.txt` for keys in the
published layout under `Benchmarks/`. Run `(cd Benchmarks && sha256sum -c SHASUMS256.txt)`
before changing a working copy. Compare the scorer digests separately.
The expected layouts are `standalone/<language>/<suite>/` and
`applications/<graph>/` under `Benchmarks/` or an unpacked release root.
Keep experimental keys outside the release. Each published class must have
a family and parent row. Front doors need an entry family.
For published comparisons require the expected checksum-list digest in
`inputs.files`. A detached key without a list is for experiments only.

Relative paths can repeat with opposite labels across generations and
graphs. If a top-level file artifact or a result's `analysisTarget` identifies
the same path suffix in another suite or graph, an unqualified finding or
trace can trigger `WRONG_BENCHMARK` even without a hash or index. A different
analysis target can be legitimate, for example when a finding points into
a header included by the target. The target alone cannot supply a detection.
Export paths that include the full suite or graph name to establish ownership.

Standalone requires a listed source path for every case in a published key,
including safe cases and cases excluded by category filters. A missing case
triggers `UNLISTED_FILE`. The scorer verifies reported case paths against the
inventory, including the portion below a routed case directory.
The application scorer checks paths against the graph inventory and the
tree beside the keys. A file added by a build or installation must remain
present for scoring if the inventory omits it.

Key links resolve to their targets for the version, checksum list and
source tree. When a SARIF artifact supplies a SHA-256 for a uniquely
identified published file, the digest must agree with the release list.

For native GCC and G++ exports, the reader also computes SHA-256 from
nonempty ASCII text in `artifacts[].contents.text`, which it treats as the
complete source file. The artifact must identify C or C++ in `sourceLanguage`
and use ASCII or UTF-8 encoding. The reader uses the run's default encoding
when the artifact omits it, and UTF-8 when neither specifies one. It skips
this calculation for result snippets, converted logs and unknown encodings.
An explicit digest must agree with the computed one.

A mismatch stops scoring even with a coverage override. If
`inputs.artifact_hashes_checked` is zero, the scorer has no digest evidence
linking the scanned sources to the release. A positive count covers only
the files compared.

Before publishing a comparison, reconcile each report with an independent
scan receipt. Record the benchmark folder, source revision, targets and
digests at scan time. Keep the command, enabled rules, exclusions, build logs,
expected shards and any transformed-source mappings. Compare the source
digests with the release list and the exported shard digests with
`inputs.files`. Verify a known positive for each analysis mode.

Use `python -I` with a clean extraction for published measurements.
Recreate dependencies and generated files before replaying a scan.

### JSON contract

Use `--json` for automation. Both scorers write `report_schema` 3.
Undefined metrics appear as `null` in JSON and `n/a` in text.

| Field | Meaning |
|---|---|
| `scorer.name`, `scorer.version` | Entry point and semantic version |
| `scorer.files` | SHA-256 of each source file in the scoring implementation |
| `scorer.sha256` | SHA-256 of the UTF-8 checksum list, sorted by relative path, with two spaces between digest and path and an LF after each row |
| `inputs.files` | Names and raw SHA-256 digests of the answer keys, SARIF files and, when used, `checksum list` |
| `inputs.runs` | File and run index, tool version, rule packs, property bags, symbolic roots, invocation times, status, exit codes and error counts |
| `inputs.runs[].conversion` | Converter identity and invocation status when conversion is declared |
| `inputs.source_check` | Available key and path checks |
| `inputs.artifact_hashes_checked` | SHA-256 comparisons completed using declared digests or complete ASCII source files embedded by GCC or G++. Zero means no digest was checked |
| `inputs.compile_database_sha256` | Standalone only. Verified working copy digest when the database differs from its published bytes, otherwise `null` |
| `inputs.disk_bindings` | Application suffixes resolved from disk, with `null` for a collision |
| `inputs.disk_files` | SHA-256 by relative path for application files used outside the published list |
| `inputs.finding_kinds` | Counts after suppression and baseline filtering, before expansion into locations |
| `inputs.undeclared_rule_findings` | Findings with unresolved rule references in runs that declare rules |
| `inputs.numeric_only_cwe_findings` | Findings whose sole CWE evidence comes from bare numeric rule IDs, counted before attribution |
| `inputs.numeric_cwe_evidence` | File label, zero-based run and result indices, and CWEs added solely by a bare rule number, including mixed evidence |
| `inputs.benchmark_id` | Suite or graph folder relative to the benchmark root, such as `standalone/java/spring` or `applications/express-django`, or `null` if the key layout is unrecognized |
| `inputs.benchmark_version` | Date inferred from the key filename, or `null` if unavailable |

Review paths and `inputs.runs[].properties` for sensitive information before
sharing reports. The text report limits file and invocation lists. The JSON
retains the individual records.

- **Standalone.** `cases[]` records the label, detection, rule IDs, CWEs and
  evidence for every in-scope case. Each evidence item includes the attribution
  source and credit decision. `counts` reconciles TP + FN and FP + TN against
  the key's vulnerable and safe totals.
- **Applications.** `flows[]` records the key, sink span, outcome, rule IDs,
  CWE evidence and a naming tier for true positives only. `applications[]`
  records local J1, threshold status, recovered hops, entry claims,
  planted class counts and S3. The `triple` array gives J1, A2 and S3 in
  that order, rounded to four decimal places. `layer2.identification_recall`
  is the share of `layer2.vulnerable_flows` found and named exactly. Inspect
  `witnessed_edges` and `front_door_evidence` for supporting locations.
  `classes` aggregates the confusion counts.

### Refusals

All four commands use the same error format. For automation pass `--json`,
check the exit status first and read stderr on exit 2. For example, a file
without a SARIF runs array produces a refusal like this.

```json
{"refused":{"code":"NOT_SARIF","message":"scan.sarif is not a SARIF file: it holds no array of runs"}}
```

Branch on `code`. The message includes context and can change. The full
set of codes is defined in [scripts/shared/errors.py](scripts/shared/errors.py).
`KEY_UNREADABLE` means the key could not be read. `KEY_TRUNCATED` means
it has fewer rows than declared. `INCOMPLETE_SCAN` indicates missing results
or a failed invocation. `NO_CASE_FINDINGS` and `NO_APPLICATION_FINDINGS`
require a coverage check before using the corresponding override.

### Checking the installation

Run the built-in checks and the complete shipped tests from the release root.
Use `--selftest` alone. Combining it with inputs or other options, including
`--json`, is a command-line error.

```sh
python scripts/score_standalone.py --selftest
python scripts/score_apps.py --selftest
python scripts/flags_to_sarif.py --selftest
python -m unittest discover -s scripts/tests -p "test_*.py"
```

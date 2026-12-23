# BenchProctor Apps 2026.12.23 -- applications (curated tier)

Service graphs in this bundle include express-django, express_ts-flask, express_ts-httplib, fastapi-spring, jakarta-nestjs, nestjs-spring.

In this release, 416 of 416 applications have exactly one declared
service hop. Report **chain J, chain precision and front-door J** alongside
S3. False claims on blocked chains or controlled entries can leave S3 unchanged.

Each `<graph>/applications/<app>/` directory holds a Docker Compose project
with a primary flow, additional vulnerable flows and benign controls.
The build files and container images identify the API generation of each
service. Each graph has two answer keys.

- `<graph>/expectedresults-2026.12.23.csv` -- one row per flow and one per front door, columns
  `key,category,vulnerable,cwe,kind,truth,app_id,archetype,service,file,line,line_end`.
  For a flow, `kind` is `primary`, `planted` or `benign` and `truth` is
  `UNSANITIZED`, `SANITIZED_BROKEN` or `SANITIZED_EFFECTIVE`. For a front door,
  `kind` is `entry`, the key is `<app_id>:entry` and `truth` is `ENTRY_WEAKNESS`
  or `ENTRY_CONTROLLED`. `file` is relative to the graph root. `line` and
  `line_end` give the inclusive sink span. A front door repeats its one line
  in both columns. The full rule is in Scoring.md section 4.
- `<graph>/expectedresults-chains-2026.12.23.csv` -- one row per chain edge per application, columns
  `app_id,archetype,edge_index,from_node,from_service,from_file,to_node,to_service,to_file,boundary,entry_service,entry_file,entry_cwe,entry_weakness_real,impact_cwe,chain_completes,planted_cwes`
  (`planted_cwes` joined with `;`; an application with no edge has one row with
  the edge columns empty).

Lines starting with `#` are comments in both files.

## Scan and score

1. Scan one graph's `applications/` tree and export SARIF 2.1.0. In a
   container, mount the graph at `/src` and scan `/src/applications/`.
   Preserve `applications/<app>/` in absolute paths and the spelling of
   source paths. Relative paths must identify one file within the graph.
   Different graphs can reuse the same relative path and line with opposite
   labels. Save the graph path, source hashes and list of analyzed files.
2. Check coverage and pass every SARIF file from the scan or their directory
   to `--tool-sarif`. Use both keys from the scanned graph. Keep `scripts/shared/`
   beside the scorer. For example, run this from the repository root.

       python scripts/score_apps.py --flows Benchmarks/applications/express-django/expectedresults-2026.12.23.csv --chains Benchmarks/applications/express-django/expectedresults-chains-2026.12.23.csv --tool-sarif your_results.sarif

Use `--accept-no-application-findings` only after confirming the tool covered
the graph and reported findings exclusively outside its applications.

The scorer prints the triple (J1, A2, S3) and detection counts by class.
Use `--json` to inspect the evidence for each flow and application.
The rules are in `Scoring.md` in the repository root.

- **J1 measures flow detection.** A finding must land on a sink statement
  and name a CWE from a flow family in this graph or an immediate parent of
  that family. A finding in shared code can qualify through a code flow
  that visits the statement. Each declared flow counts once. A qualifying
  alert on a benign flow is a false positive even if it names a different
  class in the graph. Without CWE evidence a tool gets no detections.
  The report also shows the location-only counts and J outside the triple.
- **A2 measures identification on true positives.** The union of qualifying
  evidence earns 1 for the flow's family, 0.5 for an immediate parent and
  0 for any other label. A2 is undefined without true positives.
- **S3 measures hop recovery and entry claims on completed chains.** Each
  directed hop requires consecutive services in one thread. Missing a real
  entry weakness halves the hop credit. An application with J1 below 0.5
  contributes zero. Full credit is possible even if the primary sink is missed.
- Also report naming precision and planted-CWE recall. The latter uses distinct
  vulnerable flow classes, including a vulnerable primary, and the same J1 floor.

## Contents and integrity

- `benchproctor-manifest.json` lists the version, counts by graph and answer-key hashes.
- Before modifying any files, verify the benchmark tree from the repository root
  with `(cd Benchmarks && sha256sum -c SHASUMS256.txt)`.
- Verify the scorer separately. Compare `scorer.sha256` from the `--json` report
  with the published digest for `score_apps.py` in `Changelog.md`.

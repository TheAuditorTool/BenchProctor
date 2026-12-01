# BenchProctor Apps 2026.12.01 -- applications (curated tier)

Self-contained SAST benchmark bundle of multi-service APPLICATIONS.
Frameworks: express-django, express_ts-flask, express_ts-httplib, fastapi-spring, jakarta-nestjs, nestjs-spring.

Each `<framework>/applications/<app>/` directory is one deployable application:
a docker-compose project of several services in two or three languages plus its
infrastructure targets, carrying three to five planted weaknesses, benign
look-alike modules that expect silence, and a declared cross-service chain.
Each application is written in one API generation that its services share (an
older, still widely deployed line of both frameworks, or their current one; the
standalone bundles' READMEs name each line), and each graph's applications are
split across the generations its two frameworks have in common. An application's
build files and container images name the releases it targets.
Two CSV files per framework are the public ground truth:

- `<framework>/expectedresults-2026.12.01.csv` -- one row per flow and one per front door, columns
  `key,category,vulnerable,cwe,kind,truth,app_id,archetype,service,file,line,line_end`.
  For a flow, `kind` is `primary`, `planted` or `benign` and `truth` is
  `UNSANITIZED`, `SANITIZED_BROKEN` or `SANITIZED_EFFECTIVE`. For a front door,
  `kind` is `entry`, the key is `<app_id>:entry` and `truth` is `ENTRY_WEAKNESS`
  or `ENTRY_CONTROLLED`. `file` is relative to the framework suite root; `line`
  and `line_end` are the first and last line of the flow's sink statement, the
  innermost statement or clause that holds its dangerous line, equal for a
  one-line statement (a front door repeats its one line in both). The full rule
  is in SCORING.md section 4.
- `<framework>/expectedresults-chains-2026.12.01.csv` -- one row per chain edge per application, columns
  `app_id,archetype,edge_index,from_node,from_service,from_file,to_node,to_service,to_file,boundary,entry_service,entry_file,entry_cwe,entry_weakness_real,impact_cwe,chain_completes,planted_cwes`
  (`planted_cwes` joined with `;`; an application with no edge has one row with
  the edge columns empty).

Lines starting with `#` are comments in both files.

## Scan and score

1. Point your SAST tool at one framework suite's `applications/` directory as
   one tree and export one SARIF 2.1.0 file. Artifact URIs may be relative to
   the suite root (`applications/<app>/services/<service>/<file>`, which is how
   the CSVs name them), relative to `applications/`, or absolute; a URI that
   leaves out the application's folder cannot be told apart from another
   application's file and is reported as unclaimed. A result may set
   `properties.testCaseKey` to the CSV key, which spares the line check on the
   flow's file and never the file itself; a `codeFlows` entry whose locations
   cross the services the tool followed is what earns layer-3 credit.
   A SARIF that reaches the CSVs' files under two folders (several suites in one
   scan) is refused.
2. Score it against that framework's ground truth:

       python score_apps.py --flows express-django/expectedresults-2026.12.01.csv --chains express-django/expectedresults-chains-2026.12.01.csv --tool-sarif your_results.sarif

The scorer prints the triple (J1, A2, S3), reported side by side and never
averaged into one number. The rules are in `SCORING.md` in the repository root.

- J1, flow judgment: Youden's J (sensitivity + specificity - 1) over every
  declared flow (primary, planted and benign), each judged at most once by the
  nearest finding on its file, so reporting everything scores 0 rather than 50%
  and neither the key's row order nor the SARIF's result order moves a judgment.
  A duplicate finding, or one on no declared flow, is reported and never charged.
  Broken-sanitizer recall is reported beside it.
- A2, CWE identification, over the flows the tool got right at layer 1, reading
  every CWE the findings on each flow carry: naming the flow's CWE or a narrower
  form of it (its family) scores 1.0, naming its hierarchy parent 0.5, anything
  else 0. Naming precision (1/k for findings that name k benchmark classes) is
  reported beside it.
- S3, chain reconstruction: for each application whose chain completes, the
  share of declared edges the tool's codeFlows recovered, doubled when a finding
  on the entry service's file also reports the entry weakness, scored against the
  application's own attainable maximum so a perfect solve is 1.0 with or without
  a front door; the mean over all such applications, one whose J1 is below the
  anti-gaming floor counting 0. Planted-CWE recall (each planted weakness found
  on the file that holds it, the way a standalone case is found), chain
  precision (a claim covers every edge of a chain; a claim on a chain a control
  blocks is a false claim) and controlled front doors claimed missing are
  reported beside it.

## Contents and integrity

- `benchproctor-manifest.json` -- version, per-framework counts (applications,
  flows by kind, front-door rows, chain edges), SHA-256 checksums.
- `score_apps.py` -- the stdlib scorer (no install).
- Every file is listed with its SHA-256 in the `SHASUMS256.txt` at the root of the release
  (`sha256sum -c SHASUMS256.txt` from there).

This bundle contains no answer key beyond the two public CSV files.

# BenchProctor 2026.12.23 -- bash (curated tier)

SAST benchmark bundle. Frameworks: standalone, standalone-legacy.

`<framework>/testcode/` holds labeled vulnerable/safe test cases; each
`<framework>/expectedresults-2026.12.23.csv` is the ground truth (test name, category, vulnerable,
CWE, and how the case is wired into its folder's router, its mount form).
`scripts/score_standalone.py` scores a tool's SARIF output against that CSV
for every standalone folder. Keep `scripts/shared/` beside the scorer.
It uses only the Python standard library.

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
| `standalone` | modern | bash 5 ([[ ]], $(( )), mapfile) |
| `standalone-legacy` | legacy | POSIX sh and bash 3.2 idioms (backticks, [ ], expr) |

## Tools

Some scripts run a command-line tool that a minimal system does not ship. A tool that runs
the scripts needs these packages:

| Tool | Commands | Fedora / RHEL | Debian / Ubuntu | Files |
|---|---|---|---|---|
| Apache HTTP Server tools | `htpasswd` | `httpd-tools` | `apache2-utils` | 13 |
| GnuPG | `gpg` | `gnupg2` | `gnupg` | 14 |
| MySQL client | `mysql` | `mariadb` | `default-mysql-client` | 24 |
| OpenLDAP clients | `ldapcompare`, `ldapmodify`, `ldapsearch` | `openldap-clients` | `ldap-utils` | 70 |
| OpenSSH client | `ssh` | `openssh-clients` | `openssh-client` | 14 |
| OpenSSL | `openssl` | `openssl` | `openssl` | 186 |
| PostgreSQL client | `psql` | `postgresql` | `postgresql-client` | 164 |
| SQLite 3 | `sqlite3` | `sqlite` | `sqlite3` | 92 |
| XMLStarlet | `xmlstarlet` | `xmlstarlet` | `xmlstarlet` | 46 |
| argon2 | `argon2` | `argon2` | `argon2` | 10 |
| bc | `bc` | `bc` | `bc` | 17 |
| curl | `curl` | `curl` | `curl` | 58 |
| jq | `jq` | `jq` | `jq` | 302 |
| libxml2 tools | `xmllint` | `libxml2` | `libxml2-utils` | 71 |
| libxslt | `xsltproc` | `libxslt` | `xsltproc` | 46 |
| mkpasswd | `mkpasswd` | `mkpasswd` | `whois` | 35 |
| netcat | `nc` | `nmap-ncat` | `netcat-openbsd` | 14 |
| shasum | `shasum` | `perl-Digest-SHA` | `perl` | 6 |
| uuidgen | `uuidgen` | `util-linux` | `uuid-runtime` | 10 |
| wget | `wget` | `wget` | `wget` | 76 |
| xxd | `xxd` | `vim-common` | `xxd` | 24 |

    dnf install argon2 bc curl gnupg2 httpd-tools jq libxml2 libxslt mariadb mkpasswd nmap-ncat openldap-clients openssh-clients openssl perl-Digest-SHA postgresql sqlite util-linux vim-common wget xmlstarlet
    apt install apache2-utils argon2 bc curl default-mysql-client gnupg jq ldap-utils libxml2-utils netcat-openbsd openssh-client openssl perl postgresql-client sqlite3 uuid-runtime wget whois xmlstarlet xsltproc xxd

`benchproctor-manifest.json` lists the commands each framework's scripts run.

## Notes on the labels

- **Weak hashes are labeled by the primitive, not by the purpose.** A case that digests
  data with a broken hash function is `weakhash` (CWE-328) whatever the digest is used
  for; its safe twin uses a strong one. A tool that judges a hash by what it protects
  will disagree on the cases whose digest serves no security purpose.
- **Password storage is the one hash class labeled by purpose.** A password stored with a
  fast hash, however strong the primitive, is `weak_password_hash` (CWE-916); its safe twin
  uses an adaptive password hash at a current cost. A `weakhash` case never hashes a
  credential.
- **The labels assume bash with its default options**: no `BASH_ENV`, no `SHELLOPTS`, and
  not POSIX mode (`bash --posix`, or bash started as `sh`). An inherited option can change
  what a case's expansions and redirections do.

## Scan and score

1. Scan one generation's `testcode/` directory and export SARIF 2.1.0.
   In a container, mount the generation folder at `/src` and scan `/src/testcode/`.
   Keep `testcode/` in absolute paths. Case numbers and relative paths repeat
   across suites. Save the suite path, source hashes and list of analyzed files.
2. Check coverage and include every SARIF file from that scan. Pass them together
   or give the scorer their directory. Use the key from the scanned folder.
   For example, run this from the repository root.

       python scripts/score_standalone.py your_results.sarif Benchmarks/standalone/bash/standalone/expectedresults-2026.12.23.csv

The scorer reports pooled and category-averaged Youden's J (TPR minus FPR).
Flagging every case and flagging none both score 0%. A perfect result scores +100%.
By default a finding must name the case's CWE family. Findings in shared helpers can reach
cases through code flows or related locations.
When the scored cases use multiple mount forms, the report shows TPR and FPR
for each. Check class mix and scan coverage before interpreting differences.

Use `--categories` or `--skip-categories` to declare the tool's scope.
If findings reach no case, verify coverage before using
`--accept-no-case-findings`. This option cannot override conflicting suite paths.
Verify the scorer with `python scripts/score_standalone.py --selftest`.
The rules are in `Scoring.md` in the repository root.

## Contents and integrity

- `benchproctor-manifest.json` lists the version, suite counts, answer-key hashes
  and any required native libraries or tools.
- Before modifying any files, verify the benchmark tree from the repository root
  with `(cd Benchmarks && sha256sum -c SHASUMS256.txt)`.
- Verify the scorer separately. Compare `scorer.sha256` from the `--json` report
  with the published digest for `score_standalone.py` in `Changelog.md`.

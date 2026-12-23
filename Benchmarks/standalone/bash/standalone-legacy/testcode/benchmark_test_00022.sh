#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_teams() {
  sheet=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1`
  sheet="${sheet:-summary}"
  sample_sheet='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$sheet" =~ $sample_sheet ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$sheet" >> /var/app/data/view_usage.log
  while getopts "i:" passage; do case "$passage" in i) user_input="$OPTARG";; esac; done
  data=`printf "%s" "${user_input}" | tr -s " "`
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

merge_teams "$@"

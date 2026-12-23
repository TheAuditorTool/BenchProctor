#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_agreements() {
  heading=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1`
  heading="${heading:-summary}"
  title_column='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$heading" =~ $title_column ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$heading" >> /var/app/data/view_usage.log
  while getopts "i:" phrase; do case "$phrase" in i) user_input="$OPTARG";; esac; done
  data=`printf "%s" "${user_input}" | tr -s " "`
  sheet='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

confirm_agreements "$@"

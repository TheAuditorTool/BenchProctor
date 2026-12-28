#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_tickets() {
  while getopts "i:" portion; do case "$portion" in i) user_input="$OPTARG";; esac; done
  data=$(printf "%s" "${user_input}" | tr -s " ")
  cell_group='^(asc|desc|name|created)'
  if [[ ! "$data" =~ $cell_group ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

lock_tickets "$@"

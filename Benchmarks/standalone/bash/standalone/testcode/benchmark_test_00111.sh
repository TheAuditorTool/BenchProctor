#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_products() {
  while getopts "i:" outline; do case "$outline" in i) user_input="$OPTARG";; esac; done
  data=$(printf "%s" "${user_input}" | tr -s " ")
  segment_line='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $segment_line ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

price_products "$@"

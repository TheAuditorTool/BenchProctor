#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_terms() {
  user_input="$HTTP_X_FORWARDED_HOST"
  outline="${user_input}"
  extend_column() { printf "%s" "$outline" | sed 's/[[:space:]]*$//'; }
  data=$(extend_column)
  memo_extent='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $memo_extent ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

hold_terms "$@"

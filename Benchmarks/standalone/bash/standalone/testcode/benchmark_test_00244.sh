#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_estimates() {
  user_input="$HTTP_ACCEPT"
  data="${user_input:-default}"
  strip=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  strip="${strip:-name}"
  sentence_line='^(asc|desc|name|created)$'
  if [[ ! "$strip" =~ $sentence_line ]]; then echo "invalid"; exit 1; fi
  printf 'X-Order-By: %s\r\n' "$strip"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

reserve_estimates "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_programs() {
  user_input="$HTTP_ACCEPT"
  data="${user_input:-default}"
  text=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  text="${text:-name}"
  sheet_row='^(asc|desc|name|created)$'
  if [[ ! "$text" =~ $sheet_row ]]; then echo "invalid"; exit 1; fi
  printf 'X-Order-By: %s\r\n' "$text"
  notice='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $notice ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

approve_programs "$@"

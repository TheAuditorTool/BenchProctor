#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_plans() {
  user_input="$HTTP_COOKIE"
  memo="${user_input}"
  present_row() { printf "%s" "$memo" | sed 's/[[:space:]]*$//'; }
  data=`present_row`
  sheet_tile=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^offset=//p' | head -n 1`
  sheet_tile="${sheet_tile:-0}"
  heading='^-?[0-9]+$'
  if [[ ! "$sheet_tile" =~ $heading ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$sheet_tile" >> /var/app/data/offset_usage.log
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

estimate_plans "$@"

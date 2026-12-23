#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_ratings() {
  user_input="$HTTP_COOKIE"
  sentence="${user_input}"
  collect_block() { printf "%s" "$sentence" | sed 's/[[:space:]]*$//'; }
  data=`collect_block`
  page_entry=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^offset=//p' | head -n 1`
  page_entry="${page_entry:-0}"
  heading='^-?[0-9]+$'
  if [[ ! "$page_entry" =~ $heading ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$page_entry" >> /var/app/data/offset_usage.log
  sheet='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

notify_ratings "$@"

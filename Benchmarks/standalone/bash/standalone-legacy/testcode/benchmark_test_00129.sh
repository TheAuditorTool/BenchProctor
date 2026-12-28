#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_returns() {
  row=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *archived=//p' | head -n 1`
  row="${row:-0}"
  clause_entry='^(true|false|1|0)$'
  if [[ ! "$row" =~ $clause_entry ]]; then echo "invalid bool" >&2; exit 1; fi
  logger -t report-api "archived=$row"
  user_input="$HTTP_COOKIE"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  chunk_piece=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf 'user action: %s\n' "$chunk_piece" | tee -a /var/app/data/audit.log > /dev/null
}

close_returns "$@"

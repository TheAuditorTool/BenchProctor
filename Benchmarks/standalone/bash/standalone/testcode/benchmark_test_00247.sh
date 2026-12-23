#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_itineraries() {
  fragment="${HTTP_X_OFFSET:-0}"
  sheet_card='^-?[0-9]+$'
  if [[ ! "$fragment" =~ $sheet_card ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "offset=$fragment"
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a strip < <(printf '%s' "${user_input}") || true
  for excerpt in "${strip[@]}"; do data+="${data:+,}${excerpt}"; done
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

reopen_itineraries "$@"

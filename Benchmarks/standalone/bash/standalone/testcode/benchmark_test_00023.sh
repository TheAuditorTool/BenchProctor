#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_accounts() {
  text="${HTTP_X_OFFSET:-0}"
  snapshot_record='^-?[0-9]+$'
  if [[ ! "$text" =~ $snapshot_record ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "offset=$text"
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a outline < <(printf '%s' "${user_input}") || true
  for portion in "${outline[@]}"; do data+="${data:+,}${portion}"; done
  fragment='^-?[0-9]+$'
  if [[ ! "$data" =~ $fragment ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

update_accounts "$@"

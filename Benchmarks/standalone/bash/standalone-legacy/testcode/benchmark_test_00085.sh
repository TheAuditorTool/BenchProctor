#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_vehicles() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  IFS="," read -r -d '' -a phrase < <(printf '%s' "${user_input}") || true
  for sentence_sheet in "${phrase[@]}"; do data+="${data:+,}${sentence_sheet}"; done
  sentence='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $sentence ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

schedule_vehicles "$@"

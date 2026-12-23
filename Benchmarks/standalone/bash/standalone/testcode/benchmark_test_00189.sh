#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_proposals() {
  user_input="$(cat /var/app/data/input.txt)"
  data=""
  IFS="," read -r -d '' -a excerpt < <(printf '%s' "${user_input}") || true
  for heading_tile in "${excerpt[@]}"; do data+="${data:+,}${heading_tile}"; done
  text='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $text ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

activate_proposals "$@"

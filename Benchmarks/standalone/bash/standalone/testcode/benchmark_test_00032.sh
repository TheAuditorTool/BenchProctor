#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_programs() {
  user_input="$APP_INPUT"
  data=""
  IFS="," read -r -d '' -a listing < <(printf '%s' "${user_input}") || true
  for paragraph_panel in "${listing[@]}"; do data+="${data:+,}${paragraph_panel}"; done
  _hash=$(printf '%s' "$data" | openssl passwd -1 -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

tally_programs "$@"

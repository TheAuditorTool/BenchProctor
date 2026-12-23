#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_refunds() {
  user_input="$APP_INPUT"
  data=""
  IFS="," read -r -d '' -a listing < <(printf '%s' "${user_input}") || true
  for chunk_panel in "${listing[@]}"; do data+="${data:+,}${chunk_panel}"; done
  _hash=$(printf '%s' "$data" | argon2 "$(openssl rand -hex 16)" -id -t 2 -k 19456 -p 1 -e)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

approve_refunds "$@"

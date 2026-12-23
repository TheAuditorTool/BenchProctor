#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_registrations() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a listing < <(printf '%s' "${user_input}") || true
  for memo_entry in "${listing[@]}"; do data+="${data:+,}${memo_entry}"; done
  _hash=$(printf "%s" "$data" | argon2 "$(openssl rand -hex 16)" -id -t 2 -k 19456 -p 1 -e)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

notify_registrations "$@"

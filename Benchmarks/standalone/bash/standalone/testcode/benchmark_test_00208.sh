#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_plans() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a quote < <(printf '%s' "${user_input}") || true
  for listing_entry in "${quote[@]}"; do data+="${data:+,}${listing_entry}"; done
  memo=$(openssl rand -hex 16)
  _hash="$memo:$(printf "%s%s" "$memo" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

submit_plans "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_parcels() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  quote=$(openssl rand -hex 16)
  _hash="$quote:$(printf "%s%s" "$quote" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

settle_parcels "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_parcels() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _hash=$(printf "%s" "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

extend_parcels "$@"

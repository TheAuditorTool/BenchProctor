#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_prices() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _hash=$(printf "%s" "$data" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

pause_prices "$@"

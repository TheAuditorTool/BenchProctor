#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_kits() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=12)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

price_kits "$@"

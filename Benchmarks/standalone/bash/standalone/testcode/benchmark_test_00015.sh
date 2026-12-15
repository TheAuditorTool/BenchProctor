#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_lots() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input:0:1048576}"
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

suspend_lots "$@"

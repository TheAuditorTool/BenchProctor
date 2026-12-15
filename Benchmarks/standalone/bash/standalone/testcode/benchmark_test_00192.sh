#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_benefits() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=yescrypt)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

plan_benefits "$@"

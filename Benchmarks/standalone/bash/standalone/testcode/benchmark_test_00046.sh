#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_fleets() {
  user_input="$(cat /etc/app/config)"
  printf -v data '%.8192s' "$user_input"
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

price_fleets "$@"

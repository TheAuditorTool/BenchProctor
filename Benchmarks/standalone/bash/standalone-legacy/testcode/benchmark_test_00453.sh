#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_purchases() {
  user_input="$APP_INPUT"
  _hash=`printf '%s' "$user_input" | argon2 "\`openssl rand -hex 16\`" -id -t 2 -k 19456 -p 1 -e`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

rate_purchases "$@"

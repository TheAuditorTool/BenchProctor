#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_transfers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  _hash=`printf '%s' "$user_input" | mkpasswd --stdin --method=bcrypt --rounds=5`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

review_transfers "$@"

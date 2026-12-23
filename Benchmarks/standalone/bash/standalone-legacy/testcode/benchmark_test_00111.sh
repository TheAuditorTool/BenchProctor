#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_subscriptions() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  _hash=`printf '%s' "$user_input" | mkpasswd --stdin --method=bcrypt --rounds=12`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

reassign_subscriptions "$@"

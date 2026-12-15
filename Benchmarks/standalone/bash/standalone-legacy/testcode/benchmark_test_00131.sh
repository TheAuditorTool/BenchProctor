#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_visits() {
  user_input="$APP_INPUT"
  data="${user_input//$'\t'/ }"
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

reserve_visits "$@"

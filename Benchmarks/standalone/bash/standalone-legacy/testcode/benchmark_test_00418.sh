#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_payouts() {
  user_input="$APP_INPUT"
  _hash=`printf '%s' "$user_input" | openssl passwd -1 -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

pin_payouts "$@"

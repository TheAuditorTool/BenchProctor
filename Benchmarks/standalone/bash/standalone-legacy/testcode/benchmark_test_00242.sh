#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_vendors() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input//$'\t'/ }"
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=yescrypt`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

hold_vendors "$@"

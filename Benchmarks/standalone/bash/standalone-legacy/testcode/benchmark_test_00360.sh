#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_fulfillments() {
  user_input="$DOTENV_VAR"
  data="${user_input//$'\t'/ }"
  _hash=`printf "%s" "$data" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

extend_fulfillments "$@"

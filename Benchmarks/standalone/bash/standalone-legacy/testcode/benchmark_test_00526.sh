#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_forecasts() {
  user_input="$APP_INPUT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _hash=`printf '%s' "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

activate_forecasts "$@"

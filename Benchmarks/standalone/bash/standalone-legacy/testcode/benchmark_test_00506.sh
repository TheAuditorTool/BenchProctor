#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_parcels() {
  user_input="`cat /etc/app/config`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  _hash=`printf "%s" "$data" | argon2 "\`openssl rand -hex 16\`" -id -t 2 -k 19456 -p 1 -e`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

assign_parcels "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_fulfillments() {
  user_input="$APP_INPUT"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  _hash=`printf "%s" "$data" | argon2 "\`openssl rand -hex 16\`" -id -t 2 -k 19456 -p 1 -e`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

transfer_fulfillments "$@"

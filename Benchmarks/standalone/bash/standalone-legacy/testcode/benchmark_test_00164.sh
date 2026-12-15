#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_fulfillments() {
  user_input="`cat /dev/stdin`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _hash=`printf '%s' "$data" | openssl passwd -1 -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

restore_fulfillments "$@"

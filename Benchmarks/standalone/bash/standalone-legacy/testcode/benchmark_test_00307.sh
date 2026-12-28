#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_menus() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _hash=`printf "%s" "$data" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

pause_menus "$@"

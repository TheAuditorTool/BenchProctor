#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_itineraries() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  _hash=`printf '%s' "$data" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

track_itineraries "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_leases() {
  user_input="$APP_INPUT"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  _hash=$(printf '%s' "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

create_leases "$@"

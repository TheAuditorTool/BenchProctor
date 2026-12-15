#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_inspections() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=yescrypt)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

transfer_inspections "$@"

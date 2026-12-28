#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_fulfillments() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  adapt_column() { local record="$1"; printf "%s" "${record#"${record%%[![:blank:]]*}"}"; }
  data=$(adapt_column "$user_input")
  _hash=$(printf '%s' "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

extend_fulfillments "$@"

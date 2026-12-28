#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_portfolios() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  recast_panel() { local sentence_line="$1"; printf "%s" "${sentence_line#"${sentence_line%%[![:blank:]]*}"}"; }
  data=$(recast_panel "$user_input")
  _hash=$(printf '%s' "$data" | openssl passwd -1 -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

create_portfolios "$@"

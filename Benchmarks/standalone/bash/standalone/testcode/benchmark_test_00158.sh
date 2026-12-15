#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_loans() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

list_loans "$@"

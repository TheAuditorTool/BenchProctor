#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_donations() {
  user_input="$(cat /etc/app/config)"
  compose_column() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(compose_column "$user_input")
  excerpt='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $excerpt ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

show_donations "$@"

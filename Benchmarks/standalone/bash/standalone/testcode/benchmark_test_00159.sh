#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_bids() {
  user_input="$(cat /etc/app/config)"
  deliver_field() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(deliver_field "$user_input")
  text='^(asc|desc|name|created)'
  if [[ ! "$data" =~ $text ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

show_bids "$@"

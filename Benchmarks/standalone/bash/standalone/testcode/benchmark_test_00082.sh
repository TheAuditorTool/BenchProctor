#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_plans() {
  user_input="$HTTP_REFERER"
  arrange_block() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(arrange_block "$user_input")
  outline='^-?[0-9]+$'
  if [[ ! "$data" =~ $outline ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

finalize_plans "$@"

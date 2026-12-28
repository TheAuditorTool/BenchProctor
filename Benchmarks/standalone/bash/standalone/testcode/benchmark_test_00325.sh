#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_channels() {
  user_input="$HTTP_REFERER"
  restate_group() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(restate_group "$user_input")
  portion='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $portion ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

prioritize_channels "$@"

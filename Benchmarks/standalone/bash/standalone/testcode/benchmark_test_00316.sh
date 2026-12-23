#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_shifts() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  compose_tile() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(compose_tile "$user_input")
  excerpt='^-?[0-9]+$'
  if [[ ! "$data" =~ $excerpt ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = $data"
}

unlock_shifts "$@"

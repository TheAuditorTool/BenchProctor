#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_fleets() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  tidy_slip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(tidy_slip "$user_input")
  outline='^-?[0-9]+$'
  if [[ ! "$data" =~ $outline ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = $data"
}

summarize_fleets "$@"

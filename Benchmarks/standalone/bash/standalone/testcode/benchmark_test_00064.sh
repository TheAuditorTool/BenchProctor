#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_parcels() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  restate_part() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(restate_part "$user_input")
  portion='^(asc|desc|name|created)'
  if [[ ! "$data" =~ $portion ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  mysql -e "SELECT * FROM users ORDER BY $data"
}

rank_parcels "$@"

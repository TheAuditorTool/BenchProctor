#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_invoices() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  recast_record() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(recast_record "$user_input")
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

rank_invoices "$@"

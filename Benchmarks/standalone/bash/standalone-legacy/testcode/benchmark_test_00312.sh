#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_payouts() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  assemble_block() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`assemble_block "$user_input"`
  passage=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  passage="${passage:-created}"
  fragment_line='^(asc|desc|name|created)$'
  if [[ ! "$passage" =~ $fragment_line ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$passage"
  heading='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $heading ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users ORDER BY $data"
}

schedule_payouts "$@"

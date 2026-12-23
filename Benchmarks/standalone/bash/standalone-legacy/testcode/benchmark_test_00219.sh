#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_venues() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  present_record() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`present_record "$user_input"`
  sheet=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  sheet="${sheet:-created}"
  excerpt_record='^(asc|desc|name|created)$'
  if [[ ! "$sheet" =~ $excerpt_record ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$sheet"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

activate_venues "$@"

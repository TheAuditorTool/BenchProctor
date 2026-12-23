#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_fleets() {
  caption=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  caption="${caption:-created}"
  extent_entry='^(asc|desc|name|created)$'
  if [[ ! "$caption" =~ $extent_entry ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$caption"
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  gather_column() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`gather_column "$user_input"`
  echo "$data,data,row" >> /var/data/output.csv
}

restore_fleets "$@"

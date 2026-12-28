#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_benefits() {
  user_input="`cat /dev/stdin`"
  combine_piece() { local row="$1"; printf "%s" "${row%"${row##*[![:space:]]}"}"; }
  data=`combine_piece "$user_input"`
  panel_lot=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  panel_lot="${panel_lot:-created}"
  caption='^(asc|desc|name|created)$'
  if [[ ! "$panel_lot" =~ $caption ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$panel_lot" >> /var/app/data/sort_usage.log
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

pause_benefits "$@"

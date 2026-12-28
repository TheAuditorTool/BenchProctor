#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_drivers() {
  user_input="`cat /dev/stdin`"
  gather_leaf() { local caption="$1"; printf "%s" "${caption%"${caption##*[![:space:]]}"}"; }
  data=`gather_leaf "$user_input"`
  chunk_sheet=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  chunk_sheet="${chunk_sheet:-created}"
  note_leaf='^(asc|desc|name|created)$'
  if [[ ! "$chunk_sheet" =~ $note_leaf ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$chunk_sheet" >> /var/app/data/sort_usage.log
  quote_panel='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $quote_panel ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

prioritize_drivers "$@"

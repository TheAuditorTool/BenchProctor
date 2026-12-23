#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_events() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  reshape_sheet() { local extent="$1"; printf "%s" "${extent%"${extent##*[![:space:]]}"}"; }
  data=`reshape_sheet "$user_input"`
  item_extent='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $item_extent ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

pin_events "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_addresses() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  segment='^(.*)$'
  if [[ $user_input =~ $segment ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  outline_entry='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $outline_entry ]]; then echo "invalid"; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

reassign_addresses "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_bookings() {
  user_input="$(cat /dev/stdin)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf '%s\n' "Action: $processed" >> /var/app/data/actions.log
}

update_bookings "$@"

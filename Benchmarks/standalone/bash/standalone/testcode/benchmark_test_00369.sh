#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_devices() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  strip="${HTTP_X_ORDER_BY:-name}"
  text_unit='^(asc|desc|name|created)$'
  if [[ ! "$strip" =~ $text_unit ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$strip" >> /var/app/data/order_by_usage.log
  text='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $text ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

detail_devices "$@"

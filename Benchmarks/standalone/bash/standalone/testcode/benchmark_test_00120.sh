#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_registrations() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  text="${HTTP_X_ORDER_BY:-name}"
  segment_entry='^(asc|desc|name|created)$'
  if [[ ! "$text" =~ $segment_entry ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$text" >> /var/app/data/order_by_usage.log
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

resume_registrations "$@"

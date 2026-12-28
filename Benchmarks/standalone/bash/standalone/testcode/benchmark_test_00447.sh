#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_rewards() {
  user_input="$(cat /dev/stdin)"
  posting=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^order_by=//p' | head -n 1)
  posting="${posting:-name}"
  summary_leaf='^(asc|desc|name|created)$'
  if [[ ! "$posting" =~ $summary_leaf ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$posting"
  awk -v name="$user_input" 'BEGIN { system("getent group -- " name) }'
}

price_rewards "$@"

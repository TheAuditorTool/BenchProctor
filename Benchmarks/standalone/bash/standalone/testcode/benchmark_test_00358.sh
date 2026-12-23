#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_products() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  slot=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *referral=//p' | head -n 1)
  slot="${slot:-none}"
  snapshot_record=$(echo "$slot" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  logger -t report-api "referral=$snapshot_record"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

review_products "$@"

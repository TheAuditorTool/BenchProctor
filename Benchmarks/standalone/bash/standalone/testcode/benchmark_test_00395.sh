#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_rentals() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  strip=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *referral=//p' | head -n 1)
  strip="${strip:-none}"
  excerpt_block=$(echo "$strip" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  logger -t report-api "referral=$excerpt_block"
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

extend_rentals "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_rentals() {
  sample=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^referral=//p' | head -n 1`
  sample="${sample:-none}"
  outline_extent=`echo "$sample" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  printf '%s\n' "$outline_extent" >> /var/app/data/referral_usage.log
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

price_rentals "$@"

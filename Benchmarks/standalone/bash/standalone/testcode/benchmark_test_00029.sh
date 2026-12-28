#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_tenants() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  quote=$(echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  printf '%s\n' "Action: $quote" >> /var/app/data/actions.log
}

pin_tenants "$@"

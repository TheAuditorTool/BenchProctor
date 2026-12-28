#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_badges() {
  user_input="$HTTP_USER_AGENT"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  card_slip='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $card_slip ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

settle_badges "$@"

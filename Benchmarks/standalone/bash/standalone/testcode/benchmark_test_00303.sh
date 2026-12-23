#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_discounts() {
  user_input="$HTTP_X_FORWARDED_HOST"
  extend_stack() { local detail="$1"; printf "%s" "${detail%"${detail##*[![:space:]]}"}"; }
  data=$(extend_stack "$user_input")
  record_tile='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $record_tile ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

prioritize_discounts "$@"

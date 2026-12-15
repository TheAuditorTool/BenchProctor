#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_periods() {
  user_input="$(cat /dev/stdin)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

close_periods "$@"

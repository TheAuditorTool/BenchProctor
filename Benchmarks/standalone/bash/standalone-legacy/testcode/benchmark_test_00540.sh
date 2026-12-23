#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_leases() {
  heading=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1`
  heading="${heading:-name}"
  draft_tile='^(asc|desc|name|created)$'
  if [[ ! "$heading" =~ $draft_tile ]]; then echo "invalid"; exit 1; fi
  printf 'X-Order-By: %s\r\n' "$heading"
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

transfer_leases "$@"

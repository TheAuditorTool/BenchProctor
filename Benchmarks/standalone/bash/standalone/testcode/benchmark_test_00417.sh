#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_bids() {
  heading=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1)
  heading="${heading:-summary}"
  segment_block='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$heading" =~ $segment_block ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "view=$heading"
  user_input="$QUERY_STRING"
  row='^(.*)$'
  if [[ $user_input =~ $row ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

duplicate_bids "$@"

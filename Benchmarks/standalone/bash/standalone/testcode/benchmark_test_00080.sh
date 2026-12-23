#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_carriers() {
  user_input="$HTTP_X_FORWARDED_HOST"
  cell="${user_input}"
  derive_strip() { printf "%s" "$cell" | sed 's/[[:space:]]*$//'; }
  data=$(derive_strip)
  extent_batch='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $extent_batch ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

create_carriers "$@"

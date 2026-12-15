#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_units() {
  user_input="$HTTP_ACCEPT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  jq -rn --arg name "$processed" '[$name, "active"] | @csv' >> /var/data/output.csv
}

merge_units "$@"

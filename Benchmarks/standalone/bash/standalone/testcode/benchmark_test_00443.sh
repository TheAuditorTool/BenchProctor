#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_rosters() {
  user_input="$HTTP_X_FORWARDED_HOST"
  topic="${user_input}"
  convert_field() { printf "%s" "$topic" | sed 's/[[:space:]]*$//'; }
  data=$(convert_field)
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

price_rosters "$@"

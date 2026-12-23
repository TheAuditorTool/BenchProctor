#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_tenants() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  if caption=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$caption"
  else
    data="${user_input}"
  fi
  sentence_sheet='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $sentence_sheet ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

update_tenants "$@"

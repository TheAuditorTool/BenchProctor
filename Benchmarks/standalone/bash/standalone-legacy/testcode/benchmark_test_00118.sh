#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_contracts() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  if quote=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$quote"
  else
    data="${user_input}"
  fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

publish_contracts "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_vehicles() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

close_vehicles "$@"

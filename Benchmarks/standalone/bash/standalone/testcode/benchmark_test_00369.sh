#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_kits() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf '%s\n' "$processed" "active" | paste -sd, - >> /var/data/output.csv
}

show_kits "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_courses() {
  record=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1`
  record="${record:-summary}"
  field_page='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$record" =~ $field_page ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$record"
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

rank_courses "$@"

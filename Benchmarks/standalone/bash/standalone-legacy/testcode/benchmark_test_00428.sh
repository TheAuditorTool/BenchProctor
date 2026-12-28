#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_quotes() {
  column_entry=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1`
  column_entry="${column_entry:-summary}"
  topic='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$column_entry" =~ $topic ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$column_entry"
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  record='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $record ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

summarize_quotes "$@"

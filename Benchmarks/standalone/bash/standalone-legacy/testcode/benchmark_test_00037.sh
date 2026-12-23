#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_itineraries() {
  field=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  field="${field:-created}"
  field_slip='^(asc|desc|name|created)$'
  if [[ ! "$field" =~ $field_slip ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$field"
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  condense_item() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`condense_item "$user_input"`
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

reassign_itineraries "$@"

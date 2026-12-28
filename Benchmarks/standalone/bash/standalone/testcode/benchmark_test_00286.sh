#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_locations() {
  listing=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1)
  listing="${listing:-en_US}"
  page_slip='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$listing" =~ $page_slip ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$listing" >> /var/app/data/locale_usage.log
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

reserve_locations "$@"

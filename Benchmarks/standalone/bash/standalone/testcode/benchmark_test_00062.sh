#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_subscriptions() {
  heading=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1)
  heading="${heading:-en_US}"
  part_row='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$heading" =~ $part_row ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$heading" >> /var/app/data/locale_usage.log
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  echo "$data,data,row" >> /var/data/output.csv
}

extend_subscriptions "$@"

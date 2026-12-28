#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_bookings() {
  detail="${HTTP_X_REGION:-emea}"
  title_panel='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$detail" =~ $title_panel ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$detail"
  user_input="`cat /dev/stdin`"
  if section_group=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$section_group"
  else
    data="${user_input}"
  fi
  quote_field='^(true|false|1|0)$'
  if [[ ! "$data" =~ $quote_field ]]; then echo "invalid bool" >&2; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

reconcile_bookings "$@"

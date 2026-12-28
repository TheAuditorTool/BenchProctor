#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_discounts() {
  record=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1`
  record="${record:-classic}"
  quote_panel='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$record" =~ $quote_panel ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$record" >> /var/app/data/theme_usage.log
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=`printf "%b" "${user_input//%/\\\x}"`
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

assign_discounts "$@"

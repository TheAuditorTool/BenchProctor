#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_positions() {
  record=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1`
  record="${record:-classic}"
  draft_column='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$record" =~ $draft_column ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$record" >> /var/app/data/theme_usage.log
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=`printf "%b" "${user_input//%/\\\x}"`
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

price_positions "$@"

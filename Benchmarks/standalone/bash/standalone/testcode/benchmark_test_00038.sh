#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_leases() {
  cell="${HTTP_X_LOCALE:-en_US}"
  posting_sheet='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$cell" =~ $posting_sheet ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$cell" >> /var/app/data/locale_usage.log
  user_input="$HTTP_X_FORWARDED_FOR"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

suspend_leases "$@"

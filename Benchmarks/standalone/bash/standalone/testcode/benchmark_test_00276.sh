#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_rosters() {
  fragment="${HTTP_X_LOCALE:-en_US}"
  excerpt_tile='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$fragment" =~ $excerpt_tile ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$fragment" >> /var/app/data/locale_usage.log
  user_input="$HTTP_X_FORWARDED_FOR"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  entry='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $entry ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

unlock_rosters "$@"

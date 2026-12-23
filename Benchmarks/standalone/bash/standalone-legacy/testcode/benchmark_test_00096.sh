#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_warranties() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo ""`
  card='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $card ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

duplicate_warranties "$@"

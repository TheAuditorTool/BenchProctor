#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_warranties() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  topic="${HTTP_X_CHANNEL:-retail}"
  heading_leaf='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$topic" =~ $heading_leaf ]]; then echo "invalid"; exit 1; fi
  printf 'X-Channel: %s\r\n' "$topic"
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

pin_warranties "$@"

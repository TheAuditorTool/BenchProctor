#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_orders() {
  user_input="$(cat /dev/stdin)"
  text="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$text" in
    "{"*) data="${text%"${text##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  cell_field=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^order_by=//p' | head -n 1)
  cell_field="${cell_field:-name}"
  strip='^(asc|desc|name|created)$'
  if [[ ! "$cell_field" =~ $strip ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$cell_field" >> /var/app/data/order_by_usage.log
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

lock_orders "$@"

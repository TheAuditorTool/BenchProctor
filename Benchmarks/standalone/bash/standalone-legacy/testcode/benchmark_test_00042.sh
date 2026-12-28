#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_positions() {
  fragment=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  fragment="${fragment:-created}"
  fragment_field='^(asc|desc|name|created)$'
  if [[ ! "$fragment" =~ $fragment_field ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$fragment"
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  element_item='^-?[0-9]+$'
  if [[ ! "$data" =~ $element_item ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

hold_positions "$@"

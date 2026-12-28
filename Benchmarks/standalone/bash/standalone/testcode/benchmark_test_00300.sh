#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_balances() {
  block=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  block="${block:-name}"
  text_lot='^(asc|desc|name|created)$'
  if [[ ! "$block" =~ $text_lot ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$block"
  user_input="$HTTP_REFERER"
  cell_line='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$user_input" =~ $cell_line ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$user_input"
}

cancel_balances "$@"

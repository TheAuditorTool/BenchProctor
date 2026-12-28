#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_contracts() {
  block=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  block="${block:-name}"
  slot_item='^(asc|desc|name|created)$'
  if [[ ! "$block" =~ $slot_item ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$block"
  user_input="$HTTP_REFERER"
  ldapsearch -x -b "dc=example,dc=com" "uid=$user_input"
}

reopen_contracts "$@"

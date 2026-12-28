#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_lots() {
  user_input="$HTTP_ACCEPT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  column_line='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $column_line ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

suspend_lots "$@"

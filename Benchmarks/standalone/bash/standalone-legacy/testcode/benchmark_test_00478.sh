#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_shifts() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  entry="${HTTP_X_SORT:-created}"
  piece_part='^(asc|desc|name|created)$'
  if [[ ! "$entry" =~ $piece_part ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$entry" >> /var/app/data/sort_usage.log
  ldapcompare -x "uid=$user_input,ou=people,dc=example,dc=com" "accountStatus:active"
}

split_shifts "$@"

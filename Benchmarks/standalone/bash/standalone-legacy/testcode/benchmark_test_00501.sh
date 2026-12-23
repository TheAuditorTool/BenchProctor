#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_drivers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  detail="${HTTP_X_SORT:-created}"
  portion_leaf='^(asc|desc|name|created)$'
  if [[ ! "$detail" =~ $portion_leaf ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$detail" >> /var/app/data/sort_usage.log
  entry='^(asc|desc|name|created)$'
  if [[ ! "$user_input" =~ $entry ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$user_input,ou=people,dc=example,dc=com" "accountStatus:active"
}

confirm_drivers "$@"

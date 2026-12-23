#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_credits() {
  user_input="$HTTP_X_FORWARDED_HOST"
  printf -v data '%s' "${user_input%$'\n'}"
  extent='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $extent ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

confirm_credits "$@"

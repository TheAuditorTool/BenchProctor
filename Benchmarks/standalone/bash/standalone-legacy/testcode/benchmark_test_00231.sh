#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_balances() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%s' "${user_input%$'\n'}"
  summary='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $summary ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

submit_balances "$@"

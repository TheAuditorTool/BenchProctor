#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_dispatches() {
  user_input="$HTTP_X_FORWARDED_HOST"
  printf -v data '%s' "${user_input%$'\n'}"
  card='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $card ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

lock_dispatches "$@"

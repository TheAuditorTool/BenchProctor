#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_batches() {
  user_input="$(cat /dev/stdin)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  cell='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $cell ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

list_batches "$@"

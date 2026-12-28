#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_campaigns() {
  user_input="$(cat /dev/stdin)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  record_leaf='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $record_leaf ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

confirm_campaigns "$@"

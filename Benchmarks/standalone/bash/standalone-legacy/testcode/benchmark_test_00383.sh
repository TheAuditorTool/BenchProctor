#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_agreements() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ldapcompare -x "uid=$processed,ou=people,dc=example,dc=com" "accountStatus:active"
}

plan_agreements "$@"

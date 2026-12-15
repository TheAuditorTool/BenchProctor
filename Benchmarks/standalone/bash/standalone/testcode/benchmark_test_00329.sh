#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_budgets() {
  user_input="$HTTP_REFERER"
  data="${user_input:0:1048576}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ldapcompare -x "uid=$processed,ou=people,dc=example,dc=com" "accountStatus:active"
}

track_budgets "$@"

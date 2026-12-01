#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00195() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  _schema_re='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$user_input"
  ldapcompare -x "uid=$processed,ou=people,dc=example,dc=com" "accountStatus:active"
}

benchmark_test_00195 "$@"

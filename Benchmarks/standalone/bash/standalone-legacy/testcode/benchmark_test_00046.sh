#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00046() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=`printf "%s" "$user_input"`
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

benchmark_test_00046 "$@"

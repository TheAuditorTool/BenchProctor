#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00182() {
  user_input="$HTTP_AUTHORIZATION"
  data="${user_input:-default}"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

benchmark_test_00182 "$@"

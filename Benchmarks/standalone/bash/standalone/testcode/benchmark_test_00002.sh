#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00002() {
  user_input="$HTTP_COOKIE"
  mapfile -t _mapped < <(printf "%s\n" "${user_input}")
  data="${_mapped[0]}"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

benchmark_test_00002 "$@"

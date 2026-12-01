#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00195() {
  user_input="$HTTP_HOST"
  data=`printf "%s" "${user_input}" | tr -s " "`
  ldapwhoami -x -D "uid=$data,ou=people,dc=example,dc=com" -y /run/secrets/ldap_bind_password
}

benchmark_test_00195 "$@"

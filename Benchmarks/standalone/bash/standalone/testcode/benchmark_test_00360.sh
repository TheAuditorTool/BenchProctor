#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_badges() {
  user_input="$PATH_INFO"
  data=$(printf "%b" "${user_input//%/\\x}")
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

extend_badges "$@"

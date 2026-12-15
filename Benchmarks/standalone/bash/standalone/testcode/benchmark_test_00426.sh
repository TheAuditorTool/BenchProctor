#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_suppliers() {
  user_input="$HTTP_REFERER"
  printf -v data '%s' "${user_input%$'\n'}"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

restore_suppliers "$@"

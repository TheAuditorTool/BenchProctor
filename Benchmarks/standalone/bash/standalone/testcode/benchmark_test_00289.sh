#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_receipts() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

reserve_receipts "$@"

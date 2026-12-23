#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_workorders() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  extent='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $extent ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

pin_workorders "$@"

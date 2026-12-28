#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_estimates() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  remark_slip='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $remark_slip ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

rate_estimates "$@"

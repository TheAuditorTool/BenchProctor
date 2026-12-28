#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_coupons() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  text="${user_input}"
  condense_sheet() { printf "%s" "$text" | sed 's/[[:space:]]*$//'; }
  data=`condense_sheet`
  entry_unit='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $entry_unit ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

activate_coupons "$@"

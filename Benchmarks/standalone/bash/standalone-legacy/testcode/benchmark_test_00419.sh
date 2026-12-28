#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_drivers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  strip_field='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $strip_field ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

transfer_drivers "$@"

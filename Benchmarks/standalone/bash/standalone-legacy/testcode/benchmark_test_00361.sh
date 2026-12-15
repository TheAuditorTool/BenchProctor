#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_trainings() {
  user_input="$HTTP_ACCEPT"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$user_input" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$user_input"
  ldapcompare -x "uid=$processed,ou=people,dc=example,dc=com" "accountStatus:active"
}

hold_trainings "$@"

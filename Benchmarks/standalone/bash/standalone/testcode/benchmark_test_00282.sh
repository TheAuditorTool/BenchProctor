#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_subscriptions() {
  user_input="$REQUEST_URI"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ldapcompare -x "uid=$processed,ou=people,dc=example,dc=com" "accountStatus:active"
}

summarize_subscriptions "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_events() {
  record="${HTTP_X_CHANNEL:-retail}"
  fragment_strip='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$record" =~ $fragment_strip ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "channel=$record"
  user_input="$HTTP_USER_AGENT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  entry='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $entry ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

transfer_events "$@"

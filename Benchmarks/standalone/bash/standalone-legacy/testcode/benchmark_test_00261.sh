#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_subscriptions() {
  slot="${HTTP_X_CHANNEL:-retail}"
  passage_panel='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$slot" =~ $passage_panel ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "channel=$slot"
  user_input="$HTTP_USER_AGENT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

pause_subscriptions "$@"

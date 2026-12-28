#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_pledges() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  remark_page='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$user_input" =~ $remark_page ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$user_input,ou=people,dc=example,dc=com" "accountStatus:active"
}

schedule_pledges "$@"

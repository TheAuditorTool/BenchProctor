#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_donations() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  ldapcompare -x "uid=$user_input,ou=people,dc=example,dc=com" "accountStatus:active"
}

rate_donations "$@"

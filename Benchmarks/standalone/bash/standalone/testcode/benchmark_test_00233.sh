#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_lessons() {
  user_input="$HTTP_ORIGIN"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

tally_lessons "$@"

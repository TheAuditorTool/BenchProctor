#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_programs() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

assign_programs "$@"

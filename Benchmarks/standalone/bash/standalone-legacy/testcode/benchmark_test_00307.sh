#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_branches() {
  user_input="$HTTP_USER_AGENT"
  data="${user_input//$'\t'/ }"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

split_branches "$@"

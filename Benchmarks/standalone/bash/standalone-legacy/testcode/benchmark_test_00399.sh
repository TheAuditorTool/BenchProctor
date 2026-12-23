#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_budgets() {
  user_input="$HTTP_ACCEPT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

extend_budgets "$@"

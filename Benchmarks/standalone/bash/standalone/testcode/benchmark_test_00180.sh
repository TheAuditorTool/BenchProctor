#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_shifts() {
  user_input="$HTTP_COOKIE"
  if panel=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$panel"
  else
    data="${user_input}"
  fi
  subject_strip='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $subject_strip ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

reconcile_shifts "$@"

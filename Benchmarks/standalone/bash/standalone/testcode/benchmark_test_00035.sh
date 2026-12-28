#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_refunds() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  cell="${HTTP_X_THEME:-classic}"
  text_leaf='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$cell" =~ $text_leaf ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$cell" >> /var/app/data/theme_usage.log
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

activate_refunds "$@"

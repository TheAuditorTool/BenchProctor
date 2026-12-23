#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_purchases() {
  entry="${HTTP_X_THEME:-classic}"
  posting_column='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$entry" =~ $posting_column ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$entry" >> /var/app/data/theme_usage.log
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

restore_purchases "$@"

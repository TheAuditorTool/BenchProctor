#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_trainings() {
  paragraph="${HTTP_X_THEME:-classic}"
  panel_batch='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$paragraph" =~ $panel_batch ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$paragraph" >> /var/app/data/theme_usage.log
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  detail='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $detail ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

unlock_trainings "$@"

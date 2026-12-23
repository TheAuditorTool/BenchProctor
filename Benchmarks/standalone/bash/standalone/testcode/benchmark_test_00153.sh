#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_jobs() {
  user_input="$HTTP_COOKIE"
  if part=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$part"
  else
    data="${user_input}"
  fi
  card_tile='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $card_tile ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

reschedule_jobs "$@"

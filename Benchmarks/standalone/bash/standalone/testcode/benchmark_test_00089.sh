#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_vehicles() {
  tile=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  tile="${tile:-retail}"
  paragraph_panel='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$tile" =~ $paragraph_panel ]]; then echo "invalid"; exit 1; fi
  printf 'X-Channel: %s\r\n' "$tile"
  user_input="$APP_INPUT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

review_vehicles "$@"

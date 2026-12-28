#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_portfolios() {
  cell=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  cell="${cell:-retail}"
  block_card='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$cell" =~ $block_card ]]; then echo "invalid"; exit 1; fi
  printf 'X-Channel: %s\r\n' "$cell"
  user_input="$APP_INPUT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  portion_group='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $portion_group ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

prioritize_portfolios "$@"

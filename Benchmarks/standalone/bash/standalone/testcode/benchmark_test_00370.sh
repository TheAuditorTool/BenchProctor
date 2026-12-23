#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_stores() {
  user_input="$HTTP_ORIGIN"
  data=""
  IFS="," read -r -d '' -a part < <(printf '%s' "${user_input}") || true
  for posting_block in "${part[@]}"; do data+="${data:+,}${posting_block}"; done
  card=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  card="${card:-name}"
  segment='^(asc|desc|name|created)$'
  if [[ ! "$card" =~ $segment ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$card"
  chunk='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $chunk ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

plan_stores "$@"

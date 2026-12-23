#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_tickets() {
  user_input="$HTTP_ORIGIN"
  data=""
  IFS="," read -r -d '' -a segment < <(printf '%s' "${user_input}") || true
  for remark_unit in "${segment[@]}"; do data+="${data:+,}${remark_unit}"; done
  card=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  card="${card:-name}"
  caption='^(asc|desc|name|created)$'
  if [[ ! "$card" =~ $caption ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$card"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

batch_tickets "$@"

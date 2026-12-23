#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_programs() {
  memo=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1`
  memo="${memo:-name}"
  note_stack='^(asc|desc|name|created)$'
  if [[ ! "$memo" =~ $note_stack ]]; then echo "invalid"; exit 1; fi
  printf 'X-Order-By: %s\r\n' "$memo"
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

lock_programs "$@"

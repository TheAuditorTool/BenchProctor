#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_badges() {
  cell="${HTTP_X_LOCALE:-en_US}"
  slot_batch='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$cell" =~ $slot_batch ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$cell" >> /var/app/data/locale_usage.log
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a fragment < <(printf '%s' "${user_input}") || true
  for remark in "${fragment[@]}"; do data+="${data:+,}${remark}"; done
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

pause_badges "$@"

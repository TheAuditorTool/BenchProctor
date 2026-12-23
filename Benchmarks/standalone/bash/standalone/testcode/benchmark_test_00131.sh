#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_trainings() {
  item=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1)
  item="${item:-emea}"
  snapshot_entry='^[a-zA-Z0-9%._]+$'
  if [[ ! "$item" =~ $snapshot_entry ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$item" >> /var/app/data/region_usage.log
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

reassign_trainings "$@"

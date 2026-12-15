#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_departments() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf '%s\n' "Action: $processed" >> /var/app/data/actions.log
}

notify_departments "$@"

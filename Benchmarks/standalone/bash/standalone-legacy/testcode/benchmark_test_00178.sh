#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_contracts() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf '%s\n' "$processed" "active" | paste -sd, - >> /var/data/output.csv
}

transfer_contracts "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_positions() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

reserve_positions "$@"

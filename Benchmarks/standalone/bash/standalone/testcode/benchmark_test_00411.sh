#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_budgets() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "$processed,data,row" >> /var/data/output.csv
}

estimate_budgets "$@"

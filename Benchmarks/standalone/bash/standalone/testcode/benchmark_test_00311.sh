#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_coupons() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "$processed,data,row" >> /var/data/output.csv
}

rate_coupons "$@"

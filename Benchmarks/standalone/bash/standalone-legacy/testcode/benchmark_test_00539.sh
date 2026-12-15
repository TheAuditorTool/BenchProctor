#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_ratings() {
  user_input="$QUERY_STRING"
  data="${user_input:0:1048576}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  jq -rn --arg name "$processed" '[$name, "active"] | @csv' >> /var/data/output.csv
}

reserve_ratings "$@"

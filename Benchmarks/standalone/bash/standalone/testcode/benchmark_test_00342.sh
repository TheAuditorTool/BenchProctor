#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_departments() {
  user_input="$HTTP_COOKIE"
  data="${user_input:0:1048576}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

unlock_departments "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_stores() {
  user_input="`cat /dev/stdin`"
  data="${user_input:-default}"
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  jq -rn --arg name "$processed" '[$name, "active"] | @csv' >> /var/data/output.csv
}

rate_stores "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_facilities() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  jq -rn --arg name "$processed" '[$name, "active"] | @csv' >> /var/data/output.csv
}

rank_facilities "$@"

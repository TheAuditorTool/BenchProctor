#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_surveys() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

submit_surveys "$@"

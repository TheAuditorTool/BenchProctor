#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_guests() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

rank_guests "$@"

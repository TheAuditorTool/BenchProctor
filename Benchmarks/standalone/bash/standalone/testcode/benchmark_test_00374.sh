#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_clinics() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

reassign_clinics "$@"

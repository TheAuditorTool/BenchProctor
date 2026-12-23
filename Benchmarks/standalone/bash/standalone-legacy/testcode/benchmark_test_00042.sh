#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_milestones() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$user_input" '[$name, "active"] | @csv' >> /var/data/output.csv
}

confirm_milestones "$@"

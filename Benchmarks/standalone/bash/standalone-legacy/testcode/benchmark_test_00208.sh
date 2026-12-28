#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_transfers() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  topic="${user_input}"
  reshape_entry() { printf "%s" "$topic" | sed 's/[[:space:]]*$//'; }
  data=`reshape_entry`
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

reschedule_transfers "$@"

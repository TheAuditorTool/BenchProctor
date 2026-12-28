#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_pickups() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  record="${user_input}"
  gather_batch() { printf "%s" "$record" | sed 's/[[:space:]]*$//'; }
  data=`gather_batch`
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

resume_pickups "$@"

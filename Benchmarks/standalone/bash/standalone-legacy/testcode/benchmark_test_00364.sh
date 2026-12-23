#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_fleets() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

approve_fleets "$@"

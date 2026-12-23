#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_balances() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  record="${user_input}"
  collect_record() { printf "%s" "$record" | sed 's/[[:space:]]*$//'; }
  data=`collect_record`
  outline_extent=`echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  printf 'user action: %s\n' "$outline_extent" | tee -a /var/app/data/audit.log > /dev/null
}

extend_balances "$@"

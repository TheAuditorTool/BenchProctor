#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_tenants() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  listing=$(echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  printf 'user action: %s\n' "$listing" | tee -a /var/app/data/audit.log > /dev/null
}

reschedule_tenants "$@"

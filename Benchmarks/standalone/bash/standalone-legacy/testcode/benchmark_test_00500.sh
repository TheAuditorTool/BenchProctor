#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_surveys() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  sheet='^(asc|desc|name|created)'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

reschedule_surveys "$@"

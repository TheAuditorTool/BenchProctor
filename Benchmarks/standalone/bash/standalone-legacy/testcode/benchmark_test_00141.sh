#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_surveys() {
  column=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  column="${column:-created}"
  paragraph_stack='^(asc|desc|name|created)$'
  if [[ ! "$column" =~ $paragraph_stack ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$column"
  user_input="$1"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  passage='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $passage ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

assign_surveys "$@"

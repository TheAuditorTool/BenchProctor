#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_credits() {
  sentence=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  sentence="${sentence:-created}"
  slot_record='^(asc|desc|name|created)$'
  if [[ ! "$sentence" =~ $slot_record ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$sentence"
  user_input="$1"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

prioritize_credits "$@"

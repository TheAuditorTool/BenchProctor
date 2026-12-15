#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_listings() {
  user_input="$APP_INPUT"
  printf -v data '%s' "${user_input%$'\n'}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $processed; EXECUTE user_lookup;"
}

pause_listings "$@"

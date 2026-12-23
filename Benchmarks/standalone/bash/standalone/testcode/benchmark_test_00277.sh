#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_rosters() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%s' "${user_input%$'\n'}"
  fragment='^(asc|desc|name|created)'
  if [[ ! "$data" =~ $fragment ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

approve_rosters "$@"

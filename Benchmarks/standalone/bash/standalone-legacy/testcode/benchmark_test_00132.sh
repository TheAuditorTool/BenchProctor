#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_partners() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  heading='^(asc|desc|name|created)'
  if [[ ! "$data" =~ $heading ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

hold_partners "$@"

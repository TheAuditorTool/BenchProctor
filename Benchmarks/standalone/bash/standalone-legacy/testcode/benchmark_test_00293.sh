#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_clinics() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  column='^-?[0-9]+$'
  if [[ ! "$data" =~ $column ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $data; EXECUTE user_lookup;"
}

update_clinics "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_shipments() {
  user_input="$HTTP_USER_AGENT"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  text='^-?[0-9]+$'
  if [[ ! "$data" =~ $text ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $data; EXECUTE user_lookup;"
}

unlock_shipments "$@"

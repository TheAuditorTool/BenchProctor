#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_listings() {
  user_input="$QUERY_STRING"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  panel='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $panel ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

assign_listings "$@"

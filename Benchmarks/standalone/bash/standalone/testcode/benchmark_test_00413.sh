#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_stores() {
  user_input="$QUERY_STRING"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  note_piece='^-?[0-9]+$'
  if [[ ! "$data" =~ $note_piece ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

price_stores "$@"

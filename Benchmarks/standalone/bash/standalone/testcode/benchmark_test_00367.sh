#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_tenants() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  text='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $text ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

detail_tenants "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_quotes() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  outline='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $outline ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

show_quotes "$@"

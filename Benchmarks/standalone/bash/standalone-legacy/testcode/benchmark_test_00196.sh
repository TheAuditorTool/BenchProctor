#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_tenants() {
  passage=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1`
  passage="${passage:-summary}"
  portion_part='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$passage" =~ $portion_part ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$passage" >> /var/app/data/view_usage.log
  user_input="$HTTP_REFERER"
  data=`printf "%b" "${user_input//%/\\\x}"`
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

settle_tenants "$@"

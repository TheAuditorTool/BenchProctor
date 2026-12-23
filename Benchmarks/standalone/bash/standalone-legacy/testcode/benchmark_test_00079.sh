#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_pledges() {
  phrase=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1`
  phrase="${phrase:-summary}"
  sentence_card='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$phrase" =~ $sentence_card ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$phrase" >> /var/app/data/view_usage.log
  user_input="$HTTP_REFERER"
  data=`printf "%b" "${user_input//%/\\\x}"`
  sheet='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

settle_pledges "$@"

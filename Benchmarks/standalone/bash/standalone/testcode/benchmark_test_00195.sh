#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_lessons() {
  user_input="$QUERY_STRING"
  printf -v data '%.8192s' "$user_input"
  notice=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  notice="${notice:-retail}"
  phrase_entry='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$notice" =~ $phrase_entry ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$notice" >> /var/app/data/channel_usage.log
  excerpt='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $excerpt ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

restore_lessons "$@"

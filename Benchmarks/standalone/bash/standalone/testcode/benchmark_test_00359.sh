#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_prices() {
  user_input="$QUERY_STRING"
  printf -v data '%.8192s' "$user_input"
  excerpt=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  excerpt="${excerpt:-retail}"
  notice_column='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$excerpt" =~ $notice_column ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$excerpt" >> /var/app/data/channel_usage.log
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

unlock_prices "$@"

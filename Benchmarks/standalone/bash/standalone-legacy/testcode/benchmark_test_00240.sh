#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_purchases() {
  extent="${HTTP_X_LOCALE:-en_US}"
  item_extent='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$extent" =~ $item_extent ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$extent" >> /var/app/data/locale_usage.log
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

cancel_purchases "$@"

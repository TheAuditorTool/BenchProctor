#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_receipts() {
  fragment="${HTTP_X_LOCALE:-en_US}"
  excerpt_piece='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$fragment" =~ $excerpt_piece ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$fragment" >> /var/app/data/locale_usage.log
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  heading_field='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $heading_field ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

assign_receipts "$@"

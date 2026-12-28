#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_branches() {
  note="${HTTP_X_THEME:-classic}"
  text_page='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$note" =~ $text_page ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$note" >> /var/app/data/theme_usage.log
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  slot='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $slot ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

finalize_branches "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_portfolios() {
  column="${HTTP_X_THEME:-classic}"
  block_field='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$column" =~ $block_field ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$column" >> /var/app/data/theme_usage.log
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

schedule_portfolios "$@"

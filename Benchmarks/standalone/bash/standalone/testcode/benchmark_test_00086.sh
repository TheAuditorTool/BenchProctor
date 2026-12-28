#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_ratings() {
  user_input="$1"
  data="${user_input//$'\t'/ }"
  column="${HTTP_X_LIMIT:-25}"
  listing_group='^-?[0-9]+$'
  if [[ ! "$column" =~ $listing_group ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$column" >> /var/app/data/limit_usage.log
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

close_ratings "$@"

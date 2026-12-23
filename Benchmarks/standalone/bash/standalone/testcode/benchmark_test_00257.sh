#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_trainings() {
  user_input="$HTTP_COOKIE"
  printf -v data '%.8192s' "$user_input"
  strip='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $strip ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

pin_trainings "$@"

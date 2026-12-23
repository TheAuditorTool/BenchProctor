#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_periods() {
  user_input="`cat /etc/app/config`"
  printf -v data '%s' "${user_input%$'\n'}"
  sheet='^-?[0-9]+$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

pin_periods "$@"

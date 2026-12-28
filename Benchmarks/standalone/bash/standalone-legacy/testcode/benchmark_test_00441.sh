#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_itineraries() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  page_entry='^-?[0-9]+$'
  if [[ ! "$data" =~ $page_entry ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

batch_itineraries "$@"

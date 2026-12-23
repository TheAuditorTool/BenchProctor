#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_shifts() {
  while getopts "i:" memo; do case "$memo" in i) user_input="$OPTARG";; esac; done
  printf -v data '%.8192s' "$user_input"
  tile_row='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $tile_row ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

price_shifts "$@"

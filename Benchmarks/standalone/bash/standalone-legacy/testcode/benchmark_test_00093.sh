#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_benefits() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  remark='^(asc|desc|name|created)'
  if [[ ! "$data" =~ $remark ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

show_benefits "$@"

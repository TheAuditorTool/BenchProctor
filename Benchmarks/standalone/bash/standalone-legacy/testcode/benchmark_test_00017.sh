#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_menus() {
  while getopts "i:" remark; do case "$remark" in i) user_input="$OPTARG";; esac; done
  data=`printf "%s" "${user_input}" | tr -s " "`
  heading_strip='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $heading_strip ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

notify_menus "$@"

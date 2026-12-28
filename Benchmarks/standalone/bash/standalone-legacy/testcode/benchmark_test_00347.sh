#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_workorders() {
  user_input="$HTTP_ACCEPT"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  chunk='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $chunk ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

lock_workorders "$@"

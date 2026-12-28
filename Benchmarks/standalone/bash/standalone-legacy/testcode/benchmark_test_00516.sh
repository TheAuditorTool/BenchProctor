#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_surveys() {
  user_input="${PATH_INFO#/}"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  passage_stack='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $passage_stack ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

pin_surveys "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_articles() {
  user_input="$1"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  _int_re='^-?[0-9]+$'
  if [[ ! "$data" =~ $_int_re ]]; then echo "invalid"; exit 1; fi
  parsed_id="$data"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $parsed_id"
}

summarize_articles "$@"

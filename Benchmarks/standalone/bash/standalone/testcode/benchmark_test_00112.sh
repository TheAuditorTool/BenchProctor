#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_deliveries() {
  user_input="$HTTP_REFERER"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _int_re='^-?[0-9]+$'
  if [[ ! "$data" =~ $_int_re ]]; then echo "invalid"; exit 1; fi
  parsed_id="$data"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $parsed_id"
}

rate_deliveries "$@"

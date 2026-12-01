#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00085() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\x00'/}"
  _int_re='^-?[0-9]+$'
  if [[ ! "$data" =~ $_int_re ]]; then echo "invalid"; exit 1; fi
  parsed_id="$data"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $parsed_id"
}

benchmark_test_00085 "$@"

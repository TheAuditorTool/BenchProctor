#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00144() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  IFS="," read -ra _tokens <<< "${user_input}"
  for token in "${_tokens[@]}"; do data="$token"; done
  _int_re='^-?[0-9]+$'
  if [[ ! "$data" =~ $_int_re ]]; then echo "invalid"; exit 1; fi
  parsed_id="$data"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $parsed_id"
}

benchmark_test_00144 "$@"

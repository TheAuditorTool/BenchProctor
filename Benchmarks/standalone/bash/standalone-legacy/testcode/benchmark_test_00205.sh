#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_payouts() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  IFS="," read -r -d '' -a phrase < <(printf '%s' "${user_input}") || true
  for sample_field in "${phrase[@]}"; do data+="${data:+,}${sample_field}"; done
  sheet='^-?[0-9]+$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

settle_payouts "$@"

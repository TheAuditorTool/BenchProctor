#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_payouts() {
  user_input="$PATH_INFO"
  data="${user_input:-default}"
  _int_re='^-?[0-9]+$'
  if [[ ! "$data" =~ $_int_re ]]; then echo "invalid"; exit 1; fi
  parsed_id="$data"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $parsed_id; EXECUTE user_lookup;"
}

hold_payouts "$@"

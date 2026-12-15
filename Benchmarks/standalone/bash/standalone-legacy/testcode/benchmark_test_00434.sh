#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_dispatches() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  _int_re='^-?[0-9]+$'
  if [[ ! "$data" =~ $_int_re ]]; then echo "invalid"; exit 1; fi
  parsed_id="$data"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $parsed_id; EXECUTE user_lookup;"
}

archive_dispatches "$@"

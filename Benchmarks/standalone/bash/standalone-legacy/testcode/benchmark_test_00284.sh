#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_pledges() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  sheet='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

split_pledges "$@"

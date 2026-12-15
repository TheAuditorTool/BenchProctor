#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_vendors() {
  user_input="`cat /var/app/data/input.txt`"
  data=`printf "%b" "$user_input"`
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $processed; EXECUTE user_lookup;"
}

unlock_vendors "$@"

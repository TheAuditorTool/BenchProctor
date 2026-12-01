#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00042() {
  user_input="`cat /etc/app/config`"
  data="${user_input:-default}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $processed; EXECUTE user_lookup;"
}

benchmark_test_00042 "$@"

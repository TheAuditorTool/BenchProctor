#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00162() {
  user_input="$HTTP_REFERER"
  data=`printf "%s" "$user_input"`
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

benchmark_test_00162 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00210() {
  user_input="$QUERY_STRING"
  mapfile -t _mapped < <(printf "%s\n" "${user_input}")
  data="${_mapped[0]}"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

benchmark_test_00210 "$@"

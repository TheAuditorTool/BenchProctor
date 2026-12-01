#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00129() {
  user_input="$QUERY_STRING"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$user_input'"
}

benchmark_test_00129 "$@"

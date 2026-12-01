#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00135() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%b" "$user_input")
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

benchmark_test_00135 "$@"

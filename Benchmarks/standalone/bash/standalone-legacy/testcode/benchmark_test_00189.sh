#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00189() {
  user_input="$HTTP_USER_AGENT"
  normalize() { local _v="$1"; printf "%s" "$_v" | tr -d "\r\n"; }
  data=`normalize "$user_input"`
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

benchmark_test_00189 "$@"

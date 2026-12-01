#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00074() {
  user_input="$HTTP_AUTHORIZATION"
  _first_line() { IFS= read -r _line; printf '%s' "$_line"; }
  data=`printf "%s\n" "${user_input}" | _first_line`
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

benchmark_test_00074 "$@"

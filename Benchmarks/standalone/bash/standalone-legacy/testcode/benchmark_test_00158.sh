#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00158() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  printf -v data "%s" "${user_input}"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

benchmark_test_00158 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00156() {
  user_input="$HTTP_AUTHORIZATION"
  data="${user_input//$'\x00'/}"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

benchmark_test_00156 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00135() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

benchmark_test_00135 "$@"

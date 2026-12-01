#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00130() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data="${user_input//$'\x00'/}"
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

benchmark_test_00130 "$@"

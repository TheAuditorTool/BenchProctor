#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00061() {
  user_input="$HTTP_AUTHORIZATION"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

benchmark_test_00061 "$@"

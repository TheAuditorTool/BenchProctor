#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00087() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

benchmark_test_00087 "$@"

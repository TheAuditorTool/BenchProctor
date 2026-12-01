#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00160() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do data+="$line"$'\n'; done <<< "$user_input"
  data="${data%$'\n'}"
  reset_code="$RANDOM$RANDOM"
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00160 "$@"

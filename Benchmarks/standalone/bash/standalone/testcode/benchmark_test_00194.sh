#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00194() {
  user_input="$QUERY_STRING"
  printf -v data "%s" "${user_input}"
  reset_code=$(uuidgen --random)
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00194 "$@"

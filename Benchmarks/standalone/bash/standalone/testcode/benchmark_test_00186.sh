#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00186() {
  user_input="$PATH_INFO"
  printf -v data "%s" "${user_input}"
  reset_code="$RANDOM$RANDOM"
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00186 "$@"

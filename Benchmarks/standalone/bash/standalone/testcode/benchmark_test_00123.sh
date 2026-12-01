#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00123() {
  user_input="$HTTP_AUTHORIZATION"
  reset_code=$(uuidgen --time)
  redis-cli -s /var/run/redis.sock SETEX "reset:$user_input" 900 "$reset_code" >/dev/null
}

benchmark_test_00123 "$@"

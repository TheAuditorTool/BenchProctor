#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00175() {
  user_input="$HTTP_USER_AGENT"
  reset_code=`openssl rand -hex 16`
  redis-cli -s /var/run/redis.sock SETEX "reset:$user_input" 900 "$reset_code" >/dev/null
}

benchmark_test_00175 "$@"

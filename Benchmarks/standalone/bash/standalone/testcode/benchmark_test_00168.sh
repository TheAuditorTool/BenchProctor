#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00168() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  reset_code=$(openssl rand -hex 16)
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00168 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00209() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  data="${user_input:-default}"
  reset_code=$(awk "BEGIN { srand(); print int(rand()*1000000) }")
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00209 "$@"

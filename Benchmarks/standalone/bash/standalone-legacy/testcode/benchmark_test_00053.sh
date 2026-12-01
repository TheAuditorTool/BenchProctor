#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00053() {
  user_input="$HTTP_REFERER"
  printf -v data "%s" "${user_input}"
  reset_code=`uuidgen --random`
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00053 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00093() {
  user_input="`cat /dev/stdin`"
  data=`printf "%b" "$user_input"`
  reset_code=`uuidgen --random`
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00093 "$@"

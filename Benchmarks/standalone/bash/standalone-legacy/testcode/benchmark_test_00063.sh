#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00063() {
  user_input="$HTTP_COOKIE"
  data=`printf "%s" "$user_input"`
  reset_code=`dd if=/dev/urandom bs=16 count=1 2>/dev/null | xxd -p`
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00063 "$@"

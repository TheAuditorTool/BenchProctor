#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00205() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  reset_code=`dd if=/dev/urandom bs=16 count=1 2>/dev/null | xxd -p`
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00205 "$@"

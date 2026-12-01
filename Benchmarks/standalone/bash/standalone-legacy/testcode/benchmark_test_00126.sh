#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00126() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=`echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo ""`
  reset_code=`awk "BEGIN { srand(); print int(rand()*1000000) }"`
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00126 "$@"

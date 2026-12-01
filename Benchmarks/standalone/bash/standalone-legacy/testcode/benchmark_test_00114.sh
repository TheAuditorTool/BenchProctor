#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00114() {
  user_input="$QUERY_STRING"
  data=`echo "$user_input" | xxd -r -p 2>/dev/null || echo ""`
  reset_code=`awk "BEGIN { srand(); print int(rand()*1000000) }"`
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00114 "$@"

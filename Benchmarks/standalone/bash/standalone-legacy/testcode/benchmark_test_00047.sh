#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00047() {
  user_input="$HTTP_COOKIE"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  reset_code="$RANDOM$RANDOM"
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00047 "$@"

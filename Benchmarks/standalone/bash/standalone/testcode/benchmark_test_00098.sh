#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00098() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  reset_code="$RANDOM$RANDOM"
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00098 "$@"

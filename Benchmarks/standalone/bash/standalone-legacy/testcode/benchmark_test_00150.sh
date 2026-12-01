#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00150() {
  user_input="$HTTP_AUTHORIZATION"
  data="${user_input//$'\x00'/}"
  reset_code="$RANDOM$RANDOM"
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00150 "$@"

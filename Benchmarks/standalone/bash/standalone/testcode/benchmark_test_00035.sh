#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00035() {
  user_input="$APP_INPUT"
  mapfile -t _mapped < <(printf "%s\n" "${user_input}")
  data="${_mapped[0]}"
  reset_code="$RANDOM$RANDOM"
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00035 "$@"

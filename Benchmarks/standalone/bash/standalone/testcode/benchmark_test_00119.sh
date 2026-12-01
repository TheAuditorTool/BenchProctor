#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00119() {
  user_input="$(cat /dev/stdin)"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  reset_code=$(dd if=/dev/urandom bs=16 count=1 2>/dev/null | xxd -p)
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00119 "$@"

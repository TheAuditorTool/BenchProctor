#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00105() {
  user_input="$(cat /dev/stdin)"
  normalize() { local _v="$1"; printf "%s" "$_v" | tr -d "\r\n"; }
  data=$(normalize "$user_input")
  reset_code=$(uuidgen --time)
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00105 "$@"

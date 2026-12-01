#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00204() {
  user_input="$HTTP_AUTHORIZATION"
  normalize() { local _v="$1"; printf "%s" "$_v" | tr -d "\r\n"; }
  data=`normalize "$user_input"`
  reset_code=`dd if=/dev/urandom bs=16 count=1 2>/dev/null | xxd -p`
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00204 "$@"

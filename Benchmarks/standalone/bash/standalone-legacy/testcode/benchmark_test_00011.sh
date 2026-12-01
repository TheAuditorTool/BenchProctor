#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00011() {
  user_input="$HTTP_ORIGIN"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  reset_code=`uuidgen --random`
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00011 "$@"

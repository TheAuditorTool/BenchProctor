#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00001() {
  user_input="$QUERY_STRING"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  reset_code=`openssl rand -hex 16`
  redis-cli -s /var/run/redis.sock SETEX "reset:$data" 900 "$reset_code" >/dev/null
}

benchmark_test_00001 "$@"

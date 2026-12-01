#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00068() {
  user_input="$QUERY_STRING"
  data=`echo "$user_input" | xxd -r -p 2>/dev/null || echo ""`
  echo "data" > "/var/uploads/$data"
}

benchmark_test_00068 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00099() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%b" "$user_input")
  curl -s --max-time 10 -- "$data"
}

benchmark_test_00099 "$@"

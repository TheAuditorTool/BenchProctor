#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00215() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\x00'/}"
  printf '%s' "$data" | sha1sum
}

benchmark_test_00215 "$@"

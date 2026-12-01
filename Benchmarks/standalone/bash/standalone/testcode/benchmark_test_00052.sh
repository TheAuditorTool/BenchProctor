#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00052() {
  user_input="$HTTP_COOKIE"
  printf -v data "%s" "${user_input}"
  printf '%s' "$data" | sha512sum
}

benchmark_test_00052 "$@"

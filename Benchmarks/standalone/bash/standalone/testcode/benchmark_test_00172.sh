#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00172() {
  user_input="$HTTP_ORIGIN"
  printf -v data "%s" "${user_input}"
  printf '%s' "$data" | sha1sum
}

benchmark_test_00172 "$@"

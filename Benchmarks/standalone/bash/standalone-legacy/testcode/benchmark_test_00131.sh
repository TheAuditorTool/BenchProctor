#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00131() {
  user_input="$PATH_INFO"
  printf -v data "%s" "${user_input}"
  timeout 10 sh -c "getent passwd -- $data"
}

benchmark_test_00131 "$@"

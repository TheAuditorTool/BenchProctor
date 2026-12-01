#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00196() {
  user_input="$PATH_INFO"
  printf -v data "%s" "${user_input}"
  echo "data" > "/var/uploads/$data"
}

benchmark_test_00196 "$@"

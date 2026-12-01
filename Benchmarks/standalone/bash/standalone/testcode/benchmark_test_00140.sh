#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00140() {
  user_input="$HTTP_AUTHORIZATION"
  printf -v data "%s" "${user_input}"
  rm -f "/var/app/data/$data"
}

benchmark_test_00140 "$@"

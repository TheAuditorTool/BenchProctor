#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00161() {
  user_input="`cat /dev/stdin`"
  data="${user_input:-default}"
  eval echo "~$data"
}

benchmark_test_00161 "$@"

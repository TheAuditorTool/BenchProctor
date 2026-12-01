#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00002() {
  user_input="$1"
  data=`printf "%s" "$user_input"`
  eval echo "~$data"
}

benchmark_test_00002 "$@"

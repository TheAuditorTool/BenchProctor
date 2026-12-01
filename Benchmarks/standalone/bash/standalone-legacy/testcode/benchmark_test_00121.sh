#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00121() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf '%s' "$data" | openssl dgst -sha3-256
}

benchmark_test_00121 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00125() {
  user_input="$PATH_INFO"
  data=`printf "%b" "${user_input//%/\\\x}"`
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

benchmark_test_00125 "$@"

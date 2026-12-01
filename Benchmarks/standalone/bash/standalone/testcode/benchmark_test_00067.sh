#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00067() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

benchmark_test_00067 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00197() {
  user_input="$QUERY_STRING"
  data=`printf "%s" "${user_input}" | tr -s " "`
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

benchmark_test_00197 "$@"

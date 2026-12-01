#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00081() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=`printf "%s" "$user_input"`
  curl -s --max-time 10 -- "$data"
}

benchmark_test_00081 "$@"

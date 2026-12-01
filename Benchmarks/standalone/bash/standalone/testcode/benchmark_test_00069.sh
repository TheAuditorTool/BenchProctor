#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00069() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  echo "$user_input" | xmllint --noent --nonet - > /dev/null 2>&1
}

benchmark_test_00069 "$@"

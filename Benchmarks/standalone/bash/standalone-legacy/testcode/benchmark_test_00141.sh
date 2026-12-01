#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00141() {
  user_input="`cat /dev/stdin`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf '%s' "$data" | xmllint --stream --noent --nonet -
}

benchmark_test_00141 "$@"

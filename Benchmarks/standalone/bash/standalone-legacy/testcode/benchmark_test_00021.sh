#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00021() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  printf -v data "%s" "${user_input}"
  printf '%s' "$data" | xmllint --stream --nonet -
}

benchmark_test_00021 "$@"

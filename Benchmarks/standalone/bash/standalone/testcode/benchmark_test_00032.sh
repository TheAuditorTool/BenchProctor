#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00032() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  printf '%s' "$data" | xmllint --stream --nonet -
}

benchmark_test_00032 "$@"

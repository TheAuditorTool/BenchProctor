#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00216() {
  user_input="$HTTP_HOST"
  _first_line() { IFS= read -r _line; printf '%s' "$_line"; }
  data=`printf "%s\n" "${user_input}" | _first_line`
  printf '%s' "$data" | sha512sum
}

benchmark_test_00216 "$@"

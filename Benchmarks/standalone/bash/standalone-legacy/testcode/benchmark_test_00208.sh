#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00208() {
  user_input="$HTTP_COOKIE"
  _first_line() { IFS= read -r _line; printf '%s' "$_line"; }
  data=`printf "%s\n" "${user_input}" | _first_line`
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

benchmark_test_00208 "$@"

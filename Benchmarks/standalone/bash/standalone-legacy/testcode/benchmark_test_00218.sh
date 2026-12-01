#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00218() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  _first_line() { IFS= read -r _line; printf '%s' "$_line"; }
  data=`printf "%s\n" "${user_input}" | _first_line`
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

benchmark_test_00218 "$@"

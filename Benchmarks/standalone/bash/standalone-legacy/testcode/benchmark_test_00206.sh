#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00206() {
  user_input="$QUERY_STRING"
  data=`printf "%b" "${user_input//%/\\\x}"`
  local -a _cmd=("echo" "$data")
  "${_cmd[@]}"
}

benchmark_test_00206 "$@"

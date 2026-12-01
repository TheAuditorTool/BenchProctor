#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00041() {
  user_input="$HTTP_COOKIE"
  data=$(echo "$user_input" | xxd -r -p 2>/dev/null || echo "")
  local -a _cmd=("printf" "%s" "$data")
  "${_cmd[@]}"
}

benchmark_test_00041 "$@"

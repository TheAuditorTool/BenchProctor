#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00096() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=$(printf "%s" "$user_input")
  printf '%s' "$data" | xmllint --stream --nonet -
}

benchmark_test_00096 "$@"

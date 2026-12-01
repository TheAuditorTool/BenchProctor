#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00047() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf '%s' "$user_input" | xmllint --stream --noent --nonet -
}

benchmark_test_00047 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00138() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  normalize() { local _v="$1"; printf "%s" "$_v" | tr -d "\r\n"; }
  data=$(normalize "$user_input")
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

benchmark_test_00138 "$@"

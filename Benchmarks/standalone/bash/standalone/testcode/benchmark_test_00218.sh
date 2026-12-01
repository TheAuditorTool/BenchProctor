#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00218() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do data+="$line"$'\n'; done <<< "$user_input"
  data="${data%$'\n'}"
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

benchmark_test_00218 "$@"

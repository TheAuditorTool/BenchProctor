#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00081() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do data+="$line"$'\n'; done <<< "$user_input"
  data="${data%$'\n'}"
  echo -n "$data" | sha256sum
}

benchmark_test_00081 "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00015() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do data+="$line"$'\n'; done <<< "$user_input"
  data="${data%$'\n'}"
  echo -n "$data" | sha256sum
}

benchmark_test_00015 "$@"

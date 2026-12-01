#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00132() {
  user_input="$1"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do data+="$line"$'\n'; done <<< "$user_input"
  data="${data%$'\n'}"
  rm -f "/var/app/data/$data"
}

benchmark_test_00132 "$@"

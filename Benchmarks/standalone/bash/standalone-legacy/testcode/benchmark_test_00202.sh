#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00202() {
  user_input="$HTTP_REFERER"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do data+="$line"$'\n'; done <<< "$user_input"
  data="${data%$'\n'}"
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

benchmark_test_00202 "$@"

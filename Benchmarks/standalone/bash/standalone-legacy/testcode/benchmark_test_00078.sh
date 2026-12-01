#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00078() {
  user_input="$PATH_INFO"
  data=`printf "%s" "$user_input"`
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

benchmark_test_00078 "$@"

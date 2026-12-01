#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00059() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  _rest="${user_input#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

benchmark_test_00059 "$@"

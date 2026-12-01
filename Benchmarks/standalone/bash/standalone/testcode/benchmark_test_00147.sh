#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00147() {
  user_input="$HTTP_ORIGIN"
  printf '%s' "$user_input" | openssl dgst -sha3-256
}

benchmark_test_00147 "$@"

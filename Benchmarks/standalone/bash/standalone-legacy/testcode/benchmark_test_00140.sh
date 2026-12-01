#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00140() {
  user_input="$HTTP_AUTHORIZATION"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | openssl dgst -sha3-256
}

benchmark_test_00140 "$@"

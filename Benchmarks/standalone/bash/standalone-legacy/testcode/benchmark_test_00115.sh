#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00115() {
  user_input="$HTTP_USER_AGENT"
  printf -v data "%s" "${user_input}"
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

benchmark_test_00115 "$@"

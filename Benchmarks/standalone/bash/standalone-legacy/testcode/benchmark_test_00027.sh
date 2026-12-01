#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00027() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

benchmark_test_00027 "$@"

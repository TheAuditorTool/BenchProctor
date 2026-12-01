#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00102() {
  user_input="$HTTP_ORIGIN"
  data="${user_input:-default}"
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

benchmark_test_00102 "$@"

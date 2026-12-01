#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00026() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  data=$(printf "%s" "$user_input")
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

benchmark_test_00026 "$@"

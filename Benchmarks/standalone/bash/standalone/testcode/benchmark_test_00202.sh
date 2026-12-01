#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00202() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  mapfile -t _mapped < <(printf "%s\n" "${user_input}")
  data="${_mapped[0]}"
  printf '%s' "$data" | openssl dgst -sha3-256
}

benchmark_test_00202 "$@"

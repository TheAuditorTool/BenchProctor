#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_shifts() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | openssl dgst -sha3-256
}

prioritize_shifts "$@"

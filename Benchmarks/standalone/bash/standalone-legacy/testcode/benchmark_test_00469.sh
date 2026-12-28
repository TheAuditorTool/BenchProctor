#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_branches() {
  user_input="$HTTP_REFERER"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | openssl dgst -sha3-256
}

show_branches "$@"

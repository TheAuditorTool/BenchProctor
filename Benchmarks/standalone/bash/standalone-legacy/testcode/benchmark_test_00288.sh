#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_returns() {
  user_input="$HTTP_HOST"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | openssl dgst -blake2b512
}

approve_returns "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_credits() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | openssl dgst -blake2b512
}

close_credits "$@"

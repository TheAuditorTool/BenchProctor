#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_segments() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%.8192s' "$user_input"
  echo -n "$data" | b2sum
}

transfer_segments "$@"

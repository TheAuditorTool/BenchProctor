#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_positions() {
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  echo -n "$data" | b2sum
}

review_positions "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_purchases() {
  user_input="$HTTP_ORIGIN"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

settle_purchases "$@"

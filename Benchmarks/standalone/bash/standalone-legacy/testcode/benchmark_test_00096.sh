#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_seasons() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | gpg --batch --print-md MD5
}

lock_seasons "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_pickups() {
  user_input="$APP_INPUT"
  caption='^(.*)$'
  if [[ $user_input =~ $caption ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | gpg --batch --print-md MD5
}

hold_pickups "$@"

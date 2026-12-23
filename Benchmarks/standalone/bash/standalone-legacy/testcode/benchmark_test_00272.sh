#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_categories() {
  user_input="$APP_INPUT"
  outline='^(.*)$'
  if [[ $user_input =~ $outline ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | gpg --batch --print-md SHA512
}

hold_categories "$@"

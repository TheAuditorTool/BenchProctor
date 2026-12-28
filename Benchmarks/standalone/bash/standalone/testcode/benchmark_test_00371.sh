#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_contracts() {
  user_input="$HTTP_USER_AGENT"
  slot='^(.*)$'
  if [[ $user_input =~ $slot ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

unlock_contracts "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_tickets() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  notice='^(.*)$'
  if [[ $user_input =~ $notice ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | openssl dgst -blake2b512
}

hold_tickets "$@"

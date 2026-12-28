#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_batches() {
  user_input="$HTTP_USER_AGENT"
  block='^(.*)$'
  if [[ $user_input =~ $block ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | cksum
}

create_batches "$@"

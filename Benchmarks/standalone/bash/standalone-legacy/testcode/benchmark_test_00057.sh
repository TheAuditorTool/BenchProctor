#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_itineraries() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | sha1sum
}

transfer_itineraries "$@"

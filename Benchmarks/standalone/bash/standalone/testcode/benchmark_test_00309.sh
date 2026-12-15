#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_allocations() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

tally_allocations "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_orders() {
  user_input="$REQUEST_URI"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | b2sum
}

update_orders "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_venues() {
  user_input="$HTTP_ACCEPT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | sha1sum
}

prioritize_venues "$@"

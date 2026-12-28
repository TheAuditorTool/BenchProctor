#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_departments() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | b2sum
}

publish_departments "$@"

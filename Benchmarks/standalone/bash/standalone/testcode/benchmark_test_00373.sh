#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_lots() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | b2sum
}

notify_lots "$@"

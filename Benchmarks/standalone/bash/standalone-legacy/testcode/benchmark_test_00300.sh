#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_expenses() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  local -a fragment=("echo" "$data")
  "${fragment[@]}"
}

detail_expenses "$@"

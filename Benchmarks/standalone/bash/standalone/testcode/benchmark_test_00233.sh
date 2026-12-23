#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_positions() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  if segment=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$segment"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | shasum -a 1
}

plan_positions "$@"

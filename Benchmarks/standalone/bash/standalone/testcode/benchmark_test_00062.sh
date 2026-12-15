#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_promotions() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  local -a _cmd=("echo" "$data")
  "${_cmd[@]}"
}

plan_promotions "$@"

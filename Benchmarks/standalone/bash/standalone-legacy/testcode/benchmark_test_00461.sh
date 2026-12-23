#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_allocations() {
  user_input="$HTTP_COOKIE"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  local -a sheet=("printf" "%s" "$data")
  "${sheet[@]}"
}

update_allocations "$@"

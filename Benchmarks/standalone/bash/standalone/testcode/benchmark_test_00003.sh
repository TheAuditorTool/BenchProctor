#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_discounts() {
  user_input="$HTTP_REFERER"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  local -a _cmd=("printf" "%s" "$data")
  "${_cmd[@]}"
}

settle_discounts "$@"

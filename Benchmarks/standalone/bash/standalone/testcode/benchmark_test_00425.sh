#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_payments() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

track_payments "$@"

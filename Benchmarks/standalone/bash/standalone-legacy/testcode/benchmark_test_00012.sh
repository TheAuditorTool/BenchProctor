#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_devices() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

tally_devices "$@"

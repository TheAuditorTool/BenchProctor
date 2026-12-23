#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_channels() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  extent='^(.*)$'
  if [[ $user_input =~ $extent ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

summarize_channels "$@"

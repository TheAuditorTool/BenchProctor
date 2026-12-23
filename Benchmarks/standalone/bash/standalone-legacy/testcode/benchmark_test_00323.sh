#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_rosters() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=""
  for memo in "$user_input" ""; do if [ -n "$memo" ]; then data="$memo"; break; fi; done
  printf '%s' "$data" | sha256sum
}

settle_rosters "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_estimates() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=""
  for outline in "$user_input" ""; do if [ -n "$outline" ]; then data="$outline"; break; fi; done
  printf '%s' "$data" | cksum
}

settle_estimates "$@"

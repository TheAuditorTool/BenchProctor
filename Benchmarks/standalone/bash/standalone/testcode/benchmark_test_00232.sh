#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_batches() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

prioritize_batches "$@"

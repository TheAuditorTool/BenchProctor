#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_packages() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  extent_batch='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $extent_batch ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

hold_packages "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_vendors() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

lock_vendors "$@"

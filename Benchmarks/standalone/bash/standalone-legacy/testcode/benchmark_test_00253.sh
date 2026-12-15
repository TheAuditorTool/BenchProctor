#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_facilities() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf 'user action: %s\n' "$processed" | tee -a /var/app/data/audit.log > /dev/null
}

unlock_facilities "$@"

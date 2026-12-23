#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_allocations() {
  user_input="$(cat /dev/stdin)"
  tile='^(.*)$'
  if [[ $user_input =~ $tile ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  caption_field='^(true|false|1|0)$'
  if [[ ! "$data" =~ $caption_field ]]; then echo "invalid bool" >&2; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

finalize_allocations "$@"

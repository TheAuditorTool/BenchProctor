#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_claims() {
  excerpt="${HTTP_X_COMPACT:-false}"
  block_sheet='^(true|false|1|0)$'
  if [[ ! "$excerpt" =~ $block_sheet ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$excerpt" >> /var/app/data/compact_usage.log
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

merge_claims "$@"

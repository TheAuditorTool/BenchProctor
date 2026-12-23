#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_collections() {
  user_input="$HTTP_COOKIE"
  part='^(.*)$'
  if [[ $user_input =~ $part ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  part_entry=$(echo "$quantity * 1299" | bc)
  if (( ${#part_entry} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

approve_collections "$@"

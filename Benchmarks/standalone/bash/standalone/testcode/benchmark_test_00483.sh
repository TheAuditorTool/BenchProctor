#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_timesheets() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  IFS="," read -r -d '' -a listing < <(printf '%s' "${user_input}") || true
  for part_extent in "${listing[@]}"; do data+="${data:+,}${part_extent}"; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

settle_timesheets "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_credits() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  exact_cents=$(echo "$quantity * 1299" | bc)
  if (( ${#exact_cents} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

schedule_credits "$@"

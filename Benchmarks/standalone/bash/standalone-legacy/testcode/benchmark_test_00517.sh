#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_benefits() {
  user_input="${PATH_INFO#/}"
  data=""
  while IFS= read -r content || [ -n "$content" ]; do if [ -n "$content" ]; then data+="$content"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  card_record=`echo "$quantity * 1299" | bc`
  if (( ${#card_record} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

hold_benefits "$@"

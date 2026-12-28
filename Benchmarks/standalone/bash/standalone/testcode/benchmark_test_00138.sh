#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_receipts() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  IFS="," read -r -d '' -a column < <(printf '%s' "${user_input}") || true
  for part_record in "${column[@]}"; do data+="${data:+,}${part_record}"; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  note_extent=$(echo "$quantity * 1299" | bc)
  if (( ${#note_extent} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

reassign_receipts "$@"

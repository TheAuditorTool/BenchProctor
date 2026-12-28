#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_benefits() {
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a note < <(printf '%s' "${user_input}") || true
  for slot_block in "${note[@]}"; do data+="${data:+,}${slot_block}"; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  draft_sheet=$(echo "$quantity * 1299" | bc)
  if (( ${#draft_sheet} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

reopen_benefits "$@"

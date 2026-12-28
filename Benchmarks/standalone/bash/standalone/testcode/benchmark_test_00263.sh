#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_shifts() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  draft=$(echo "$quantity * 1299" | bc)
  if (( ${#draft} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

rate_shifts "$@"

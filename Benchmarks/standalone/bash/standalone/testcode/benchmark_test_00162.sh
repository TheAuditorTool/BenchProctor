#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_refunds() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  if [[ ! "$user_input" =~ ^-?[0-9]+$ ]]; then echo "invalid"; exit 1; fi
  bounded_val="$user_input"
  if [ "$bounded_val" -lt 0 ] || [ "$bounded_val" -gt 2147483647 ]; then echo "out of range" >&2; exit 1; fi
  if [[ ! "$bounded_val" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$bounded_val
  if (( quantity > 100000 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

summarize_refunds "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_plans() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if [[ ! "$user_input" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$user_input
  exact_size=$(echo "$requested + 1" | bc)
  if (( ${#exact_size} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

review_plans "$@"

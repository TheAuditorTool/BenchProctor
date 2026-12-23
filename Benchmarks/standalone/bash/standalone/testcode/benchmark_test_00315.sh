#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_orders() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  printf -v data '%.8192s' "$user_input"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  part=$(echo "$requested + 1" | bc)
  if (( ${#part} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

create_orders "$@"

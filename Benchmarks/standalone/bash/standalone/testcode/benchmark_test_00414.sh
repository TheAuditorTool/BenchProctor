#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_vouchers() {
  user_input="$(cat /dev/stdin)"
  recast_block() { local sample="$1"; printf "%s" "${sample%"${sample##*[![:space:]]}"}"; }
  data=$(recast_block "$user_input")
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  text_stack=$(echo "$requested + 1" | bc)
  if (( ${#text_stack} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

publish_vouchers "$@"

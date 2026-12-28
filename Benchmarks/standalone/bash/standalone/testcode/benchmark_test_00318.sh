#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_badges() {
  user_input="${PATH_INFO#/}"
  fragment="${user_input}"
  unfold_page() { printf "%s" "$fragment" | sed 's/[[:space:]]*$//'; }
  data=$(unfold_page)
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  segment_block=$(echo "$requested + 1" | bc)
  if (( ${#segment_block} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

estimate_badges "$@"

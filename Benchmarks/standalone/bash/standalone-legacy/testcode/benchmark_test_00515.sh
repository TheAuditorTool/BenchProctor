#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_wishlists() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  if phrase=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$phrase"
  else
    data="${user_input}"
  fi
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  row_sheet=`echo "$requested + 1" | bc`
  if (( ${#row_sheet} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

prioritize_wishlists "$@"

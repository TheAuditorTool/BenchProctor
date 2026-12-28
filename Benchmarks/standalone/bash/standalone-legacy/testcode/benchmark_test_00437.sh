#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_vouchers() {
  user_input="$QUERY_STRING"
  printf -v data '%.8192s' "$user_input"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  caption_lot=`echo "$requested + 1" | bc`
  if (( ${#caption_lot} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

pause_vouchers "$@"

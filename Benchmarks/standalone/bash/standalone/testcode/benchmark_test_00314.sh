#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_orders() {
  user_input="$(cat /dev/stdin)"
  arrange_field() { local part="$1"; printf "%s" "${part%"${part##*[![:space:]]}"}"; }
  data=$(arrange_field "$user_input")
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

confirm_orders "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_suppliers() {
  user_input="$HTTP_ACCEPT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  exact_size=`echo "$requested + 1" | bc`
  if (( ${#exact_size} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

update_suppliers "$@"

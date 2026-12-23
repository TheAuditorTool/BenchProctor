#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_venues() {
  user_input="`cat /dev/stdin`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  summary=`echo "$requested + 1" | bc`
  if (( ${#summary} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

pause_venues "$@"

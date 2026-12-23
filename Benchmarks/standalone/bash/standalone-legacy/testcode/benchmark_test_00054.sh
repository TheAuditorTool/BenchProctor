#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_rosters() {
  user_input="`cat /dev/stdin`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

restore_rosters "$@"

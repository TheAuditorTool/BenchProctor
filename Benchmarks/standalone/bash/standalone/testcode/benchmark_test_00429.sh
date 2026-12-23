#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_estimates() {
  user_input="$QUERY_STRING"
  column="${user_input}"
  restate_field() { printf "%s" "$column" | sed 's/[[:space:]]*$//'; }
  data=$(restate_field)
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

settle_estimates "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_quotes() {
  user_input="$QUERY_STRING"
  printf -v data '%.8192s' "$user_input"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

unlock_quotes "$@"

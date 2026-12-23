#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_carts() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r content || [ -n "$content" ]; do if [ -n "$content" ]; then data+="$content"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

suspend_carts "$@"

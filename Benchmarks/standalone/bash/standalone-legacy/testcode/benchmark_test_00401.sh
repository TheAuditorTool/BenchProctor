#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_grants() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r sentence || [ -n "$sentence" ]; do if [ -n "$sentence" ]; then data+="$sentence"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  caption_item=`echo "$requested + 1" | bc`
  if (( ${#caption_item} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

plan_grants "$@"

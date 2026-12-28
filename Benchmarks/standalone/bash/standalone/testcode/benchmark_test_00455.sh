#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_courses() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  topic_panel=$(echo "$requested + 1" | bc)
  if (( ${#topic_panel} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

reconcile_courses "$@"

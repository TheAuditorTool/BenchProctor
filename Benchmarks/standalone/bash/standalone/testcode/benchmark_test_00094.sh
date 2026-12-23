#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_loans() {
  user_input="$HTTP_REFERER"
  if [[ ! "$user_input" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$user_input
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

approve_loans "$@"

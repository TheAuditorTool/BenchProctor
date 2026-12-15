#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_balances() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

summarize_balances "$@"

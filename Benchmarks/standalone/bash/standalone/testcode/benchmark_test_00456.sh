#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_vehicles() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:0:1048576}"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

list_vehicles "$@"

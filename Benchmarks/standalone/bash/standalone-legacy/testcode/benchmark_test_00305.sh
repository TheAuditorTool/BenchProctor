#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_departments() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data="${user_input:-default}"
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  quote=`echo "$requested + 1" | bc`
  if (( ${#quote} > 18 )); then echo "out of range" >&2; exit 1; fi
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

confirm_departments "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_accounts() {
  user_input="$HTTP_ACCEPT"
  quote="${user_input}"
  gather_sheet() { printf "%s" "$quote" | sed 's/[[:space:]]*$//'; }
  data=`gather_sheet`
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

archive_accounts "$@"

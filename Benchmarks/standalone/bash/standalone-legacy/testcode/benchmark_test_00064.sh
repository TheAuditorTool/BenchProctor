#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_proposals() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  if remark=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$remark"
  else
    data="${user_input}"
  fi
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

archive_proposals "$@"

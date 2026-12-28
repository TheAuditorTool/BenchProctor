#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_tasks() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if note=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$note"
  else
    data="${user_input}"
  fi
  if [[ ! "$data" =~ ^-?[0-9]+$ ]]; then echo "not a number" >&2; exit 1; fi
  requested=$data
  alloc_size=$((requested + 1))
  echo "alloc:$alloc_size"
}

close_tasks "$@"

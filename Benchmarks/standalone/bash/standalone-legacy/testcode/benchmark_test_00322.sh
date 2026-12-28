#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_leases() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  if snapshot=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$snapshot"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

unlock_leases "$@"

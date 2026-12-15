#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_proposals() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | shasum -a 1
}

restore_proposals "$@"

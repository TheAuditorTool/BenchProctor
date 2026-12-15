#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_fleets() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | gpg --batch --print-md SHA512
}

finalize_fleets "$@"

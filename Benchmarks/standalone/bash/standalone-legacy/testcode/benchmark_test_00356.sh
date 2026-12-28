#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_benefits() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if record=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$record"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | shasum -a 1
}

lock_benefits "$@"

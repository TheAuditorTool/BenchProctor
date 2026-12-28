#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_enrollments() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if part=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$part"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | cksum -a blake2b
}

merge_enrollments "$@"

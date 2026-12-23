#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_projects() {
  user_input="`cat /dev/stdin`"
  if notice=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$notice"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | gpg --batch --print-md MD5
}

list_projects "$@"

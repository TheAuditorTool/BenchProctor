#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_purchases() {
  user_input="`cat /dev/stdin`"
  if part=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$part"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | b2sum
}

pin_purchases "$@"

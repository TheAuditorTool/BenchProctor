#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_seasons() {
  user_input="`cat /dev/stdin`"
  if note=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$note"
  else
    data="${user_input}"
  fi
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

confirm_seasons "$@"

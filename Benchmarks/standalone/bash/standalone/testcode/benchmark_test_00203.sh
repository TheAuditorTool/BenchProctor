#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_drivers() {
  user_input="$(cat /dev/stdin)"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

review_drivers "$@"

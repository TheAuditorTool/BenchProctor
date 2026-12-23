#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_categories() {
  user_input="`cat /dev/stdin`"
  if segment=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$segment"
  else
    data="${user_input}"
  fi
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

summarize_categories "$@"

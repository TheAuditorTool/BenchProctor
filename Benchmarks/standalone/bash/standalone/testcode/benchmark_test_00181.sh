#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_categories() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  processed=$(echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  printf 'user action: %s\n' "$processed" | tee -a /var/app/data/audit.log > /dev/null
}

merge_categories "$@"

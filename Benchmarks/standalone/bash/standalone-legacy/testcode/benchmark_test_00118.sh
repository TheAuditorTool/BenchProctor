#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_menus() {
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a record < <(printf '%s' "${user_input}") || true
  for excerpt_item in "${record[@]}"; do data+="${data:+,}${excerpt_item}"; done
  printf '%s' "$data" | gpg --batch --print-md MD5
}

hold_menus "$@"

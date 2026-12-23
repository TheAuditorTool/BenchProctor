#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_drivers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  if memo=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$memo"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | shasum -a 1
}

plan_drivers "$@"

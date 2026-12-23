#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_budgets() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  if part=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$part"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | shasum -a 512
}

suspend_budgets "$@"

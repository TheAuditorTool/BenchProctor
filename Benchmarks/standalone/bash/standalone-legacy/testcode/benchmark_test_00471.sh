#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_balances() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | cksum
}

unlock_balances "$@"

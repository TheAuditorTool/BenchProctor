#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_budgets() {
  user_input="$(cat /dev/stdin)"
  printf '%s' "$user_input" | b2sum
}

rank_budgets "$@"

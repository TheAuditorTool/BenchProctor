#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_payouts() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%b" "$user_input")
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

assign_payouts "$@"

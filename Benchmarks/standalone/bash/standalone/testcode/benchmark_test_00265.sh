#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_expenses() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%.8192s' "$user_input"
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

rate_expenses "$@"

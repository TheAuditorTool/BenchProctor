#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_reservations() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%.8192s' "$user_input"
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

merge_reservations "$@"

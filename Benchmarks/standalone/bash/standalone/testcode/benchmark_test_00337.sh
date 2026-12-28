#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_tickets() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

rank_tickets "$@"

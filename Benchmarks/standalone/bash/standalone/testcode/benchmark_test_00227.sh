#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_reviews() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

transfer_reviews "$@"

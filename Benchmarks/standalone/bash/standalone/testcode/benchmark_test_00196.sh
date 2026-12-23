#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_transfers() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

batch_transfers "$@"

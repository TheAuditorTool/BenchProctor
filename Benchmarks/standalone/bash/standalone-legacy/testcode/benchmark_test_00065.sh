#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_receipts() {
  user_input="`cat /dev/stdin`"
  note='^(.*)$'
  if [[ $user_input =~ $note ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

extend_receipts "$@"

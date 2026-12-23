#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_periods() {
  user_input="`cat /dev/stdin`"
  card='^(.*)$'
  if [[ $user_input =~ $card ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

rank_periods "$@"

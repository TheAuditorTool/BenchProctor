#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_workorders() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  posting='^(.*)$'
  if [[ $user_input =~ $posting ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

reassign_workorders "$@"

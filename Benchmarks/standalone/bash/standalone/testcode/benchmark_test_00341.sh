#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_claims() {
  user_input="$(cat /dev/stdin)"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

update_claims "$@"

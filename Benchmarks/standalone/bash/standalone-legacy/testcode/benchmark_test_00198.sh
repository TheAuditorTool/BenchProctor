#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_trainings() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  memo='^(.*)$'
  if [[ $user_input =~ $memo ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

review_trainings "$@"

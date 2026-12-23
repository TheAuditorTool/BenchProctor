#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_periods() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  extent='^(.*)$'
  if [[ $user_input =~ $extent ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  subject_stack="${data//..\//}"
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$subject_stack"
}

reassign_periods "$@"

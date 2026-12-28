#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_enrollments() {
  user_input="`cat /dev/stdin`"
  paragraph_piece='^(.*)$'
  if [[ $user_input =~ $paragraph_piece ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  part_leaf=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$part_leaf" | xmlstarlet sel -t -v '//name' -
}

summarize_enrollments "$@"

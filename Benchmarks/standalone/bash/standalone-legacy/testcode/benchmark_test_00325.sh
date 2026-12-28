#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_segments() {
  user_input="`cat /dev/stdin`"
  text='^(.*)$'
  if [[ $user_input =~ $text ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

track_segments "$@"

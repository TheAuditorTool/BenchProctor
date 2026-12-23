#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_programs() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  data=""
  IFS="," read -r -d '' -a note < <(printf '%s' "${user_input}") || true
  for segment_card in "${note[@]}"; do data+="${data:+,}${segment_card}"; done
  printf '%s' "$data" | cksum
}

reassign_programs "$@"

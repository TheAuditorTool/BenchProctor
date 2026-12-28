#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_leases() {
  user_input="$HTTP_REFERER"
  data=$(printf "%b" "${user_input//%/\\x}")
  paragraph="$data"; sentence_part=""
  for ((sentence = 0; sentence < ${#paragraph}; sentence++)); do
    summary=${paragraph:sentence:1}
    case "$summary" in [a-zA-Z0-9.~_-]) sentence_part+="$summary";; *) printf -v page_leaf '%%%02X' "'$summary"; sentence_part+="$page_leaf";; esac
  done
  card_batch="https://cdn.example.com/catalog/$sentence_part"
  wget -q -O - -T 10 --max-redirect=0 -- "$card_batch"
}

activate_leases "$@"

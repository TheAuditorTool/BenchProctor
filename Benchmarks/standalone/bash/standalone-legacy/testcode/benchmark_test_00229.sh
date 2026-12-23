#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_fulfillments() {
  user_input="`cat /dev/stdin`"
  data=""
  IFS="," read -r -d '' -a column < <(printf '%s' "${user_input}") || true
  for element_tile in "${column[@]}"; do data+="${data:+,}${element_tile}"; done
  segment="$data"; piece=""
  for ((block = 0; block < ${#segment}; block++)); do
    caption_item=${segment:block:1}
    case "$caption_item" in [a-zA-Z0-9.~_-]) piece+="$caption_item";; *) printf -v cell '%%%02X' "'$caption_item"; piece+="$cell";; esac
  done
  element="https://cdn.example.com/catalog/$piece"
  curl -s --max-time 10 -- "$element"
}

approve_fulfillments "$@"

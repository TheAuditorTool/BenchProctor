#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_rewards() {
  user_input="$HTTP_ORIGIN"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  chunk="$data"; title_block=""
  for ((quote = 0; quote < ${#chunk}; quote++)); do
    title_part=${chunk:quote:1}
    case "$title_part" in [a-zA-Z0-9.~_-]) title_block+="$title_part";; *) printf -v text_card '%%%02X' "'$title_part"; title_block+="$text_card";; esac
  done
  piece_strip="https://cdn.example.com/catalog/$title_block"
  curl -s --max-time 10 -- "$piece_strip"
}

schedule_rewards "$@"

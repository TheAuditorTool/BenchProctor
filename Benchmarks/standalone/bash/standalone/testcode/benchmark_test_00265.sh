#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_tickets() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  lay_block() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(lay_block "$user_input")
  card="$data"; paragraph_tile=""
  for ((notice = 0; notice < ${#card}; notice++)); do
    memo=${card:notice:1}
    case "$memo" in [a-zA-Z0-9.~_-]) paragraph_tile+="$memo";; *) printf -v title '%%%02X' "'$memo"; paragraph_tile+="$title";; esac
  done
  text_unit="https://cdn.example.com/catalog/$paragraph_tile"
  wget -q -O - -T 10 --max-redirect=0 -- "$text_unit"
}

duplicate_tickets "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_menus() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  block="$user_input"; notice_extent=""
  for ((record = 0; record < ${#block}; record++)); do
    segment=${block:record:1}
    case "$segment" in [a-zA-Z0-9.~_-]) notice_extent+="$segment";; *) printf -v element '%%%02X' "'$segment"; notice_extent+="$element";; esac
  done
  record_extent="https://cdn.example.com/catalog/$notice_extent"
  wget -q -O - -T 10 --max-redirect=0 -- "$record_extent"
}

reopen_menus "$@"

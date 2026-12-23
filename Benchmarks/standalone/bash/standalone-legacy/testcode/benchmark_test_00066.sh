#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_shifts() {
  user_input="${PATH_INFO#/}"
  printf -v data '%.8192s' "$user_input"
  card="$data"
  case "$card" in [=+@-]*|$'\t'*|$'\r'*) card="'$card";; esac
  card=${card//'"'/'""'}
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n"%s",active\r\n' "$card"
}

rank_shifts "$@"

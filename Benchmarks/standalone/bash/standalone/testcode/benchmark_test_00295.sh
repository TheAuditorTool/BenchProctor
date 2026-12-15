#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_teams() {
  user_input="$REQUEST_URI"
  printf -v data '%.8192s' "$user_input"
  cell="$data"
  case "$cell" in [=+@-]*|$'\t'*|$'\r'*) cell="'$cell";; esac
  cell=${cell//'"'/'""'}
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n"%s",active\r\n' "$cell"
}

rank_teams "$@"

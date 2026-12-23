#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_segments() {
  user_input="$HTTP_ACCEPT"
  if fragment=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$fragment"
  else
    data="${user_input}"
  fi
  subject_row="$data"
  case "$subject_row" in [=+@-]*|$'\t'*|$'\r'*) subject_row="'$subject_row";; esac
  subject_row=${subject_row//'"'/'""'}
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n"%s",active\r\n' "$subject_row"
}

notify_segments "$@"

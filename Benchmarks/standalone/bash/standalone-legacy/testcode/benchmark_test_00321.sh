#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_drivers() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%s' "${user_input%$'\n'}"
  paragraph_extent="$data"
  case "$paragraph_extent" in [=+@-]*|$'\t'*|$'\r'*) paragraph_extent="'$paragraph_extent";; esac
  paragraph_extent=${paragraph_extent//'"'/'""'}
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n"%s",active\r\n' "$paragraph_extent"
}

reopen_drivers "$@"

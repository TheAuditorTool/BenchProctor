#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_inspections() {
  title=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *note=//p' | head -n 1`
  title="${title:-none}"
  heading_row="$title"
  case "$heading_row" in [=+@-]*|$'\t'*|$'\r'*) heading_row="'$heading_row";; esac
  heading_row=${heading_row//'"'/'""'}
  printf '"%s",submitted\n' "$heading_row" >> /var/data/note_history.csv
  user_input="`cat /dev/stdin`"
  data=""
  for card in "$user_input" ""; do if [ -n "$card" ]; then data="$card"; break; fi; done
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

approve_inspections "$@"

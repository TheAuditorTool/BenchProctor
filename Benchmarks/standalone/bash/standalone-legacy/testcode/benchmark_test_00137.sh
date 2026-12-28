#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_guests() {
  record=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *note=//p' | head -n 1`
  record="${record:-none}"
  paragraph_item="$record"
  case "$paragraph_item" in [=+@-]*|$'\t'*|$'\r'*) paragraph_item="'$paragraph_item";; esac
  paragraph_item=${paragraph_item//'"'/'""'}
  printf '"%s",submitted\n' "$paragraph_item" >> /var/data/note_history.csv
  user_input="`cat /dev/stdin`"
  data=""
  for entry_tile in "$user_input" ""; do if [ -n "$entry_tile" ]; then data="$entry_tile"; break; fi; done
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

detail_guests "$@"

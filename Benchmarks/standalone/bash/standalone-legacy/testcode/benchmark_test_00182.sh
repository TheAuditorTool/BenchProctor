#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_units() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=""
  while IFS= read -r title || [ -n "$title" ]; do if [ -n "$title" ]; then data+="$title"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  segment_unit="${HTTP_X_THEME:-classic}"
  note_block='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$segment_unit" =~ $note_block ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$segment_unit" >> /var/app/data/theme_usage.log
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

list_units "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_visits() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=""
  while IFS= read -r topic || [ -n "$topic" ]; do if [ -n "$topic" ]; then data+="$topic"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  section_group="${HTTP_X_THEME:-classic}"
  summary='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$section_group" =~ $summary ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$section_group" >> /var/app/data/theme_usage.log
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

tally_visits "$@"

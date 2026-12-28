#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_tickets() {
  user_input="${PATH_INFO#/}"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  part=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1)
  part="${part:-summary}"
  content_column='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$part" =~ $content_column ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$part" >> /var/app/data/view_usage.log
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

hold_tickets "$@"

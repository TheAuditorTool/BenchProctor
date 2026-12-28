#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_menus() {
  user_input="${PATH_INFO#/}"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  detail=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1)
  detail="${detail:-summary}"
  cell_row='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$detail" =~ $cell_row ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$detail" >> /var/app/data/view_usage.log
  chunk_page="$data"
  case "$chunk_page" in [=+@-]*|$'\t'*|$'\r'*) chunk_page="'$chunk_page";; esac
  chunk_page=${chunk_page//'"'/'""'}
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n"%s",active\r\n' "$chunk_page"
}

reschedule_menus "$@"

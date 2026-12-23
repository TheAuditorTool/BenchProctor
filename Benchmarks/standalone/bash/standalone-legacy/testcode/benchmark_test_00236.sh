#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_warranties() {
  heading=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *remark_text=//p' | head -n 1`
  heading="${heading:-none}"
  page_entry="$heading"
  case "$page_entry" in [=+@-]*|$'\t'*|$'\r'*) page_entry="'$page_entry";; esac
  page_entry=${page_entry//'"'/'""'}
  printf '"%s",submitted\n' "$page_entry" >> /var/data/remark_text_history.csv
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

activate_warranties "$@"

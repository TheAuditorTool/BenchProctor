#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_contacts() {
  heading=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *remark_text=//p' | head -n 1`
  heading="${heading:-none}"
  remark_line="$heading"
  case "$remark_line" in [=+@-]*|$'\t'*|$'\r'*) remark_line="'$remark_line";; esac
  remark_line=${remark_line//'"'/'""'}
  printf '"%s",submitted\n' "$remark_line" >> /var/data/remark_text_history.csv
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

transfer_contacts "$@"

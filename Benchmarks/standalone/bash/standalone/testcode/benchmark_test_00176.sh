#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_devices() {
  user_input="$(cat /dev/stdin)"
  extent="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$extent" in
    "{"*) data="${extent%"${extent##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  subject_sheet=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^order_by=//p' | head -n 1)
  subject_sheet="${subject_sheet:-name}"
  text='^(asc|desc|name|created)$'
  if [[ ! "$subject_sheet" =~ $text ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$subject_sheet" >> /var/app/data/order_by_usage.log
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

restore_devices "$@"

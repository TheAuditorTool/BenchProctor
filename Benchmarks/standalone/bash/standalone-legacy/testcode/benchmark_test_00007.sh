#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_timesheets() {
  section="${HTTP_X_ORDER_BY:-name}"
  summary_row='^(asc|desc|name|created)$'
  if [[ ! "$section" =~ $summary_row ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$section" >> /var/app/data/order_by_usage.log
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  quote_page='^(true|false|1|0)$'
  if [[ ! "$data" =~ $quote_page ]]; then echo "invalid bool" >&2; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

submit_timesheets "$@"

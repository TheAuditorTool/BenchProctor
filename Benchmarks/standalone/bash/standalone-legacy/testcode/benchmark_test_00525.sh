#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_proposals() {
  fragment="${HTTP_X_ORDER_BY:-name}"
  strip_line='^(asc|desc|name|created)$'
  if [[ ! "$fragment" =~ $strip_line ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$fragment" >> /var/app/data/order_by_usage.log
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

reschedule_proposals "$@"

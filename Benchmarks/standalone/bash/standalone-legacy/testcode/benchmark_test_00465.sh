#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_timesheets() {
  user_input="$HTTP_REFERER"
  data="${user_input:0:1048576}"
  fragment=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1`
  fragment="${fragment:-en_US}"
  column_group='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$fragment" =~ $column_group ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$fragment" >> /var/app/data/locale_usage.log
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

resume_timesheets "$@"

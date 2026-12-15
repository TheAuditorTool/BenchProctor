#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_branches() {
  user_input="$QUERY_STRING"
  printf -v data '%s' "${user_input%$'\n'}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xmllint --xpath "//user[name='$processed']" /var/data/users.xml
}

reschedule_branches "$@"

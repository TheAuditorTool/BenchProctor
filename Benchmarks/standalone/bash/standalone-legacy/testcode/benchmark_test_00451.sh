#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_locations() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input:0:1048576}"
  slot=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1`
  slot="${slot:-summary}"
  paragraph_slip='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$slot" =~ $paragraph_slip ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "view=$slot"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

list_locations "$@"

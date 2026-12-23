#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_tours() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input:0:1048576}"
  part=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1`
  part="${part:-summary}"
  sheet_leaf='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$part" =~ $sheet_leaf ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "view=$part"
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

list_tours "$@"

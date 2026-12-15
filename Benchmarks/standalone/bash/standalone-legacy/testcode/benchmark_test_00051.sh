#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_bookings() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xsltproc --param user "'$processed'" /etc/app/user_lookup.xsl /var/data/users.xml
}

reassign_bookings "$@"

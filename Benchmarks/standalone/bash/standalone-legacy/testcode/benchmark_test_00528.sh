#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_carriers() {
  user_input="$HTTP_COOKIE"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xmlstarlet sel -t -v "//user[name='$processed']/email" /var/data/users.xml
}

finalize_carriers "$@"

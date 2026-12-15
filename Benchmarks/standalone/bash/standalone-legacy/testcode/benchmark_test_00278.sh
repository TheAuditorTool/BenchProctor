#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_orders() {
  user_input="$QUERY_STRING"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

reconcile_orders "$@"

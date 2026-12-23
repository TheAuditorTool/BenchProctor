#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_periods() {
  user_input="$QUERY_STRING"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  chunk='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $chunk ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

reassign_periods "$@"

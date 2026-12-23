#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_patients() {
  user_input="$QUERY_STRING"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  caption='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $caption ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

assign_patients "$@"

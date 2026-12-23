#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_loans() {
  user_input="$HTTP_USER_AGENT"
  data="${user_input:-default}"
  extent='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $extent ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

price_loans "$@"

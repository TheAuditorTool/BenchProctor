#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_workorders() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  detail='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $detail ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

tally_workorders "$@"

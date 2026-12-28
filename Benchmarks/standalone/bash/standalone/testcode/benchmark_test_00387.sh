#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_credits() {
  user_input="$QUERY_STRING"
  data=$(printf "%b" "${user_input//%/\\x}")
  outline='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $outline ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

reopen_credits "$@"

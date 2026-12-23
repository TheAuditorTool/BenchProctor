#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_patients() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  chunk='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $chunk ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

settle_patients "$@"

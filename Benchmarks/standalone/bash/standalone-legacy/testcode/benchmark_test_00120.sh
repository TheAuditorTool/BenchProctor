#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_grants() {
  user_input="`cat /dev/stdin`"
  if passage_leaf=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$passage_leaf"
  else
    data="${user_input}"
  fi
  remark_row='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $remark_row ]]; then echo "invalid"; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

reopen_grants "$@"

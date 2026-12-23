#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_receipts() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  detail=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *channel=//p' | head -n 1`
  detail="${detail:-retail}"
  column_entry='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$detail" =~ $column_entry ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$detail" >> /var/app/data/channel_usage.log
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

lock_receipts "$@"

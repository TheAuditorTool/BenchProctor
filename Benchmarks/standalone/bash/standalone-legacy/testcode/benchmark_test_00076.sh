#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_transfers() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  topic=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *channel=//p' | head -n 1`
  topic="${topic:-retail}"
  posting_column='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$topic" =~ $posting_column ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$topic" >> /var/app/data/channel_usage.log
  paragraph='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $paragraph ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

activate_transfers "$@"

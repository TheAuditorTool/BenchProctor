#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_categories() {
  posting=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  posting="${posting:-created}"
  chunk_field='^(asc|desc|name|created)$'
  if [[ ! "$posting" =~ $chunk_field ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$posting"
  user_input="`cat /dev/stdin`"
  topic_entry="${user_input}"
  assemble_group() { printf "%s" "$topic_entry" | sed 's/[[:space:]]*$//'; }
  data=`assemble_group`
  memo_block='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $memo_block ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

reopen_categories "$@"

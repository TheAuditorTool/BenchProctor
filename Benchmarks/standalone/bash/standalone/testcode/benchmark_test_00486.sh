#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_partners() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  column=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *theme=//p' | head -n 1)
  column="${column:-classic}"
  item_leaf='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$column" =~ $item_leaf ]]; then echo "invalid"; exit 1; fi
  printf 'X-Theme: %s\r\n' "$column"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

merge_partners "$@"

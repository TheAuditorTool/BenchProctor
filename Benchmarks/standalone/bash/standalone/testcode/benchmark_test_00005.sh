#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_warranties() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  outline="${HTTP_X_LIMIT:-25}"
  heading_leaf='^-?[0-9]+$'
  if [[ ! "$outline" =~ $heading_leaf ]]; then echo "invalid"; exit 1; fi
  printf 'X-Limit: %s\r\n' "$outline"
  portion='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $portion ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users ORDER BY $data"
}

assign_warranties "$@"

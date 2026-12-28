#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_kits() {
  user_input="`cat /dev/stdin`"
  fragment='^(asc|desc|name|created)'
  if [[ ! "$user_input" =~ $fragment ]]; then echo "invalid"; exit 1; fi
  case "$user_input" in asc|desc|created) user_input=id ;; esac
  mysql -e "SELECT * FROM users ORDER BY $user_input"
}

unlock_kits "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_donations() {
  user_input="$HTTP_USER_AGENT"
  slot='^(asc|desc|name|created)$'
  if [[ ! "$user_input" =~ $slot ]]; then echo "invalid"; exit 1; fi
  case "$user_input" in asc|desc|created) user_input=id ;; esac
  mysql -e "SELECT * FROM users ORDER BY $user_input"
}

approve_donations "$@"

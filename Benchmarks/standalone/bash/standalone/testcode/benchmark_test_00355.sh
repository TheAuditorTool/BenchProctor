#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_guests() {
  user_input="$(cat /var/app/data/input.txt)"
  text='^(asc|desc|name|created)'
  if [[ ! "$user_input" =~ $text ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users ORDER BY $user_input"
}

close_guests "$@"

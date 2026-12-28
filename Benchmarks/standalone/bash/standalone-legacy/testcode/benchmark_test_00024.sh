#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_timesheets() {
  user_input="$1"
  printf -v data '%s' "${user_input%$'\n'}"
  extent='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $extent ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

show_timesheets "$@"

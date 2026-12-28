#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_patients() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%.8192s' "$user_input"
  portion="${HTTP_X_SORT:-created}"
  slot_panel='^(asc|desc|name|created)$'
  if [[ ! "$portion" =~ $slot_panel ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$portion" >> /var/app/data/sort_usage.log
  mysql -e "SELECT * FROM users WHERE id = $data"
}

rate_patients "$@"

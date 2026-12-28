#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_proposals() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%.8192s' "$user_input"
  column="${HTTP_X_SORT:-created}"
  card_sheet='^(asc|desc|name|created)$'
  if [[ ! "$column" =~ $card_sheet ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$column" >> /var/app/data/sort_usage.log
  piece_block='^-?[0-9]+$'
  if [[ ! "$data" =~ $piece_block ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = $data"
}

notify_proposals "$@"

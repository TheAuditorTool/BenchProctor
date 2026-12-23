#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_reviews() {
  user_input="`cat /var/app/data/input.txt`"
  data=`printf "%b" "$user_input"`
  sentence='^-?[0-9]+$'
  if [[ ! "$data" =~ $sentence ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = $data"
}

archive_reviews "$@"

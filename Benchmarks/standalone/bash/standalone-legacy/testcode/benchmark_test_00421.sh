#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_contracts() {
  user_input="`cat /var/app/data/input.txt`"
  data=`printf "%b" "$user_input"`
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

rank_contracts "$@"

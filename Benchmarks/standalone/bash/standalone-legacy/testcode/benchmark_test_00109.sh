#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_deliveries() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  tile='^(asc|desc|name|created)'
  if [[ ! "$data" =~ $tile ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  mysql -e "SELECT * FROM users ORDER BY $data"
}

approve_deliveries "$@"

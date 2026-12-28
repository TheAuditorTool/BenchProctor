#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_bids() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  sheet='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  mysql -e "SELECT * FROM users ORDER BY $data"
}

tally_bids "$@"

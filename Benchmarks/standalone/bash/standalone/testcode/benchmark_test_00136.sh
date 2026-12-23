#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_leases() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  portion="${HTTP_X_LIMIT:-25}"
  portion_group='^-?[0-9]+$'
  if [[ ! "$portion" =~ $portion_group ]]; then echo "invalid"; exit 1; fi
  printf 'X-Limit: %s\r\n' "$portion"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

confirm_leases "$@"

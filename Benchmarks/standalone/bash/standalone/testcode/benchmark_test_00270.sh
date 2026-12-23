#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_partners() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  excerpt='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $excerpt ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

transfer_partners "$@"

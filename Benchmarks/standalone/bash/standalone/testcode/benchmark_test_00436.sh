#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_courses() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  segment='^(.*)$'
  if [[ $user_input =~ $segment ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _hash=$(printf "%s" "$data" | argon2 "$(openssl rand -hex 16)" -id -t 2 -k 19456 -p 1 -e)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

duplicate_courses "$@"

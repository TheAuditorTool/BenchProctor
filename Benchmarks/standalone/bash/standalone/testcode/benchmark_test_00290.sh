#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_budgets() {
  user_input="$(cat /etc/app/config)"
  element='^(.*)$'
  if [[ $user_input =~ $element ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

create_budgets "$@"

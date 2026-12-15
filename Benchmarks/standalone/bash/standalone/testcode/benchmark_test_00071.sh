#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_allocations() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  printf -v data '%.8192s' "$user_input"
  _hash=$(printf '%s' "$data" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

extend_allocations "$@"

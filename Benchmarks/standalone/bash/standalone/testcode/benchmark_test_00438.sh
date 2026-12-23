#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_pickups() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  _hash=$(printf '%s' "$user_input" | openssl passwd -1 -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

lock_pickups "$@"

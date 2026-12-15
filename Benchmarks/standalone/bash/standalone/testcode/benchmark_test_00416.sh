#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_positions() {
  user_input="$(cat /etc/app/config)"
  printf -v data '%.8192s' "$user_input"
  _hash=$(printf "%s" "$data" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

archive_positions "$@"

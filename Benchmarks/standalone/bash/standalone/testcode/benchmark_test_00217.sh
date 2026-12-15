#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_partners() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  _hash=$(printf '%s' "$data" | openssl passwd -1 -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

confirm_partners "$@"

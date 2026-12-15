#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_benefits() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  _hash=$(printf '%s' "$data" | openssl passwd -1 -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

close_benefits "$@"

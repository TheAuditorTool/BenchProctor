#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_grants() {
  user_input="$(cat /etc/app/config)"
  data="${user_input//$'\t'/ }"
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  _hash=$(printf "%s" "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

archive_grants "$@"

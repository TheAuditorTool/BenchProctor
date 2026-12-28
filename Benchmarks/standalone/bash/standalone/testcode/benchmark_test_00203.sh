#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_lessons() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input:-default}"
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | htpasswd -n -i -B -C 12 member | cut -d: -f2)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  _hash=$(printf '%s' "$data" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

confirm_lessons "$@"

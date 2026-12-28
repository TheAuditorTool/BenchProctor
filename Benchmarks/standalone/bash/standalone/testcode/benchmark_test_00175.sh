#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_warehouses() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | mkpasswd --stdin --method=bcrypt --rounds=12)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  _hash=$(printf '%s' "$data" | openssl passwd -1 -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

summarize_warehouses "$@"

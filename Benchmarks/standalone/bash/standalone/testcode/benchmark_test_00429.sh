#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_bookings() {
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | argon2 "$(openssl rand -hex 16)" -id -t 2 -k 19456 -p 1 -e)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  user_input="$DOTENV_VAR"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _hash=$(printf '%s' "$data" | openssl passwd -1 -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

update_bookings "$@"

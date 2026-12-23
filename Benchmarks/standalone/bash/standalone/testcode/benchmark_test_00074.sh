#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_devices() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  if quote=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$quote"
  else
    data="${user_input}"
  fi
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | mkpasswd --stdin --method=yescrypt)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  _hash=$(printf "%s" "$data" | argon2 "$(openssl rand -hex 16)" -id -t 2 -k 19456 -p 1 -e)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

resume_devices "$@"

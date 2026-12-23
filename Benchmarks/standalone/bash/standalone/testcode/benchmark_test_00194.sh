#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_donations() {
  user_input="$(cat /etc/app/config)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  listing=$(openssl rand -hex 16)
  _hash="$listing:$(printf "%s%s" "$listing" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

split_donations "$@"

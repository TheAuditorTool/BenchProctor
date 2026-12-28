#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_bids() {
  user_input="$(cat /etc/app/config)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | mkpasswd --stdin --method=bcrypt --rounds=12)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  card_row=$(openssl rand -hex 16)
  _hash="$card_row:$(printf "%s%s" "$card_row" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

pin_bids "$@"

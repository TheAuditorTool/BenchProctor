#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_menus() {
  user_input="$(cat /etc/app/config)"
  data="${user_input//$'\t'/ }"
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  sheet_card=$(openssl rand -hex 16)
  _hash="$sheet_card:$(printf "%s%s" "$sheet_card" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

batch_menus "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_surveys() {
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | mkpasswd --stdin --method=yescrypt)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  user_input="$DOTENV_VAR"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _hash=$(printf "%s" "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

reserve_surveys "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_transfers() {
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=$(printf '%s' "$answer" | mkpasswd --stdin --method=bcrypt --rounds=12)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  user_input="$APP_INPUT"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

approve_transfers "$@"

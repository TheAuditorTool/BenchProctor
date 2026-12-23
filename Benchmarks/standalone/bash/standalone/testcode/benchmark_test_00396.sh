#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_channels() {
  user_input="$APP_INPUT"
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=$(printf '%s' "$answer" | mkpasswd --stdin --method=bcrypt --rounds=12)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  _hash=$(printf '%s' "$user_input" | htpasswd -n -i -B -C 12 member | cut -d: -f2)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

schedule_channels "$@"

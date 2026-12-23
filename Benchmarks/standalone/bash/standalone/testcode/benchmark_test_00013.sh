#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_lots() {
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=$(printf '%s' "$answer" | mkpasswd --stdin --method=yescrypt)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  user_input="$DOTENV_VAR"
  data=""
  for listing in "$user_input" ""; do if [ -n "$listing" ]; then data="$listing"; break; fi; done
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

unlock_lots "$@"

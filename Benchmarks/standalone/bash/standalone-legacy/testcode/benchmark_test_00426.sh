#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_facilities() {
  user_input="$DOTENV_VAR"
  printf -v data '%.8192s' "$user_input"
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=`printf '%s' "$recovery" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=12`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

reopen_facilities "$@"

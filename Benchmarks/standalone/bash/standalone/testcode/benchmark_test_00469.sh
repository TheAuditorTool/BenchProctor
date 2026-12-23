#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_events() {
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=$(printf '%s' "$recovery" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  user_input="$APP_INPUT"
  listing="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$listing" in
    "{"*) data="${listing%"${listing##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=12)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

list_events "$@"

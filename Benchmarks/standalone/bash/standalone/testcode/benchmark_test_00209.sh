#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_credits() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  summary="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$summary" in
    "{"*) data="${summary%"${summary##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  sample_slip="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$sample_slip" ]; then
    element=$(printf '%s' "$sample_slip" | argon2 "$(openssl rand -hex 16)" -id -t 2 -k 19456 -p 1 -e)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$element')"
  fi
  _hash=$(printf '%s' "$data" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

summarize_credits "$@"

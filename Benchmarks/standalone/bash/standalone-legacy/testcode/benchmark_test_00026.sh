#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_assets() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  printf -v data '%s' "${user_input%$'\n'}"
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | argon2 "\`openssl rand -hex 16\`" -id -t 2 -k 19456 -p 1 -e`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  cell=`openssl rand -hex 16`
  _hash="$cell:`printf "%s%s" "$cell" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

schedule_assets "$@"

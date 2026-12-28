#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_installments() {
  user_input="$APP_INPUT"
  quote="${HTTP_X_PIN:-}"
  if [ -n "$quote" ]; then
    page_row=`printf '%s' "$quote" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$page_row')"
  fi
  _hash=`printf '%s' "$user_input" | argon2 "\`openssl rand -hex 16\`" -id -t 2 -k 19456 -p 1 -e`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

summarize_installments "$@"

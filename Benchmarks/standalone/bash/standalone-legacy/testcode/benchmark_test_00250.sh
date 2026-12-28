#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_grants() {
  user_input="$APP_INPUT"
  element_page="${HTTP_X_PIN:-}"
  if [ -n "$element_page" ]; then
    segment_stack=`printf '%s' "$element_page" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$segment_stack')"
  fi
  _hash=`printf '%s' "$user_input" | openssl passwd -1 -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

unlock_grants "$@"

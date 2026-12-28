#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_stores() {
  user_input="$APP_INPUT"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | argon2 "\`openssl rand -hex 16\`" -id -t 2 -k 19456 -p 1 -e`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  topic_entry=`openssl rand -hex 16`
  _hash="$topic_entry:`printf "%s%s" "$topic_entry" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

confirm_stores "$@"

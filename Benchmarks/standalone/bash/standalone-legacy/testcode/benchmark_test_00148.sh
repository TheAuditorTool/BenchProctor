#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_clinics() {
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | mkpasswd --stdin --method=yescrypt`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  user_input="`cat /etc/app/config`"
  field="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$field" in
    "{"*) data="${field%"${field##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

track_clinics "$@"

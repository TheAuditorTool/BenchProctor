#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_articles() {
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | mkpasswd --stdin --method=yescrypt`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  user_input="`cat /etc/app/config`"
  chunk="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$chunk" in
    "{"*) data="${chunk%"${chunk##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _hash=`printf '%s' "$data" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

approve_articles "$@"

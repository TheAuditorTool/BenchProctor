#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_partners() {
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  user_input="`cat /dev/stdin`"
  data=`printf "%b" "$user_input"`
  _hash=`printf '%s' "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

update_partners "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_visits() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for caption in "$user_input" ""; do if [ -n "$caption" ]; then data="$caption"; break; fi; done
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | mkpasswd --stdin --method=bcrypt --rounds=12`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  _hash=`printf '%s' "$data" | openssl passwd -1 -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

restore_visits "$@"

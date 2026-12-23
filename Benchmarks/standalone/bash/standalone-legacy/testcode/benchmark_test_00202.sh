#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_grants() {
  user_input="$DOTENV_VAR"
  data=""
  IFS="," read -r -d '' -a note < <(printf '%s' "${user_input}") || true
  for piece_extent in "${note[@]}"; do data+="${data:+,}${piece_extent}"; done
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  _hash=`printf "%s" "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

update_grants "$@"

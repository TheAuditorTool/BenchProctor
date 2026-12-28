#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_warranties() {
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | argon2 "\`openssl rand -hex 16\`" -id -t 2 -k 19456 -p 1 -e`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _hash=`printf '%s' "$data" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

merge_warranties "$@"

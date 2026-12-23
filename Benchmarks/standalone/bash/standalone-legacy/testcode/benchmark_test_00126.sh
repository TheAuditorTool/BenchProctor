#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_patients() {
  user_input="$APP_INPUT"
  data=""
  for cell in "$user_input" ""; do if [ -n "$cell" ]; then data="$cell"; break; fi; done
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  listing_extent=`openssl rand -hex 16`
  _hash="$listing_extent:`printf "%s%s" "$listing_extent" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

rank_patients "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_receipts() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for note in "$user_input" ""; do if [ -n "$note" ]; then data="$note"; break; fi; done
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | mkpasswd --stdin --method=bcrypt --rounds=12`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  _hash=`printf '%s' "$data" | argon2 "\`openssl rand -hex 16\`" -id -t 2 -k 19456 -p 1 -e`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

detail_receipts "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_benefits() {
  user_input="$DOTENV_VAR"
  data=""
  IFS="," read -r -d '' -a cell < <(printf '%s' "${user_input}") || true
  for strip_part in "${cell[@]}"; do data+="${data:+,}${strip_part}"; done
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  note=`openssl rand -hex 16`
  _hash="$note:`printf "%s%s" "$note" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

price_benefits "$@"

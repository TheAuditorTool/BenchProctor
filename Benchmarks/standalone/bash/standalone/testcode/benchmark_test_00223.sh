#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_assets() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=$(printf '%s' "$recovery" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  _hash=$(printf '%s' "$data" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

summarize_assets "$@"

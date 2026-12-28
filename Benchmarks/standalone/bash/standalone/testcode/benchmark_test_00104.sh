#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_jobs() {
  user_input="$(cat /dev/stdin)"
  outline="${user_input}"
  arrange_item() { printf "%s" "$outline" | sed 's/[[:space:]]*$//'; }
  data=$(arrange_item)
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=$(printf '%s' "$recovery" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  _hash=$(printf '%s' "$data" | argon2 "$(openssl rand -hex 16)" -id -t 2 -k 19456 -p 1 -e)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

finalize_jobs "$@"

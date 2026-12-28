#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_lessons() {
  user_input="$(cat /dev/stdin)"
  remark_block="${user_input}"
  extend_stack() { printf "%s" "$remark_block" | sed 's/[[:space:]]*$//'; }
  data=$(extend_stack)
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=$(printf '%s' "$recovery" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  _hash=$(printf '%s' "$data" | openssl passwd -1 -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

estimate_lessons "$@"

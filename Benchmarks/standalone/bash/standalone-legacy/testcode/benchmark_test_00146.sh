#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_timesheets() {
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=`printf '%s' "$recovery" | mkpasswd --stdin --method=yescrypt`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  user_input="$DOTENV_VAR"
  data=""
  for card in "$user_input" ""; do if [ -n "$card" ]; then data="$card"; break; fi; done
  _hash=`printf "%s" "$data" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

assign_timesheets "$@"

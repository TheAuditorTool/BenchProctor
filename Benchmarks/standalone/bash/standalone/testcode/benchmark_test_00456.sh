#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_milestones() {
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=$(printf '%s' "$answer" | mkpasswd --stdin --method=yescrypt)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  user_input="$DOTENV_VAR"
  data=""
  for quote in "$user_input" ""; do if [ -n "$quote" ]; then data="$quote"; break; fi; done
  _hash=$(printf '%s' "$data" | openssl passwd -6 -salt "rounds=600000\$$(openssl rand -hex 8)" -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

reschedule_milestones "$@"

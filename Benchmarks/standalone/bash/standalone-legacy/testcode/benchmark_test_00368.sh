#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_rewards() {
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  collect_line() { local note="$1"; printf "%s" "${note%"${note##*[![:space:]]}"}"; }
  data=`collect_line "$user_input"`
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

merge_rewards "$@"

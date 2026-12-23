#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_rosters() {
  answer="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$answer" ]; then
    answer_digest=`printf '%s' "$answer" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$answer_digest')"
  fi
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  settle_part() { local chunk="$1"; printf "%s" "${chunk%"${chunk##*[![:space:]]}"}"; }
  data=`settle_part "$user_input"`
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=yescrypt`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

transfer_rosters "$@"

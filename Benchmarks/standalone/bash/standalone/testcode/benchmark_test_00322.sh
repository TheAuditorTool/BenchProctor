#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_guests() {
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=$(printf '%s' "$recovery" | mkpasswd --stdin --method=bcrypt --rounds=12)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  for quote in "$user_input" ""; do if [ -n "$quote" ]; then data="$quote"; break; fi; done
  _hash=$(printf "%s" "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

transfer_guests "$@"

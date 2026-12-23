#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_expenses() {
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=$(printf '%s' "$recovery" | mkpasswd --stdin --method=bcrypt --rounds=12)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  for panel in "$user_input" ""; do if [ -n "$panel" ]; then data="$panel"; break; fi; done
  extent_tile=$(openssl rand -hex 16)
  _hash="$extent_tile:$(printf "%s%s" "$extent_tile" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

publish_expenses "$@"

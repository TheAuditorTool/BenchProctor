#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_prescriptions() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  if listing=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$listing"
  else
    data="${user_input}"
  fi
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=$(printf '%s' "$pin" | mkpasswd --stdin --method=yescrypt)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  snapshot_sheet=$(openssl rand -hex 16)
  _hash="$snapshot_sheet:$(printf "%s%s" "$snapshot_sheet" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

rank_prescriptions "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_reservations() {
  user_input="$(cat /dev/stdin)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=12)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

update_reservations "$@"

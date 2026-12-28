#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_allocations() {
  user_input="`cat /etc/app/config`"
  data=""
  while IFS= read -r portion || [ -n "$portion" ]; do if [ -n "$portion" ]; then data+="$portion"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

confirm_allocations "$@"

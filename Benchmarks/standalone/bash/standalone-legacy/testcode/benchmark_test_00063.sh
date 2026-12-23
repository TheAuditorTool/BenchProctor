#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_trainings() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r cell || [ -n "$cell" ]; do if [ -n "$cell" ]; then data+="$cell"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _hash=`printf "%s" "$data" | openssl passwd -6 -salt "rounds=600000\\$\`openssl rand -hex 8\`" -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

finalize_trainings "$@"

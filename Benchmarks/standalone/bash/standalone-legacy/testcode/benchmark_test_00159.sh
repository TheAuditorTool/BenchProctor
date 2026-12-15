#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_lessons() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _hash=`printf "%s" "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

rank_lessons "$@"

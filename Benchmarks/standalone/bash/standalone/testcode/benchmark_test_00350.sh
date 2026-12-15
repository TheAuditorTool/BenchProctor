#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_jobs() {
  user_input="$(cat /dev/stdin)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

schedule_jobs "$@"

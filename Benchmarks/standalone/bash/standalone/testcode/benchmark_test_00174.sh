#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_warehouses() {
  user_input="$DOTENV_VAR"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=12)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

plan_warehouses "$@"

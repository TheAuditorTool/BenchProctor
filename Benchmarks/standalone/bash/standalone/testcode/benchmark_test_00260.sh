#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_grants() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  data+="${user_input}"
  record=$(openssl rand -hex 16)
  _hash="$record:$(printf "%s%s" "$record" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

reopen_grants "$@"

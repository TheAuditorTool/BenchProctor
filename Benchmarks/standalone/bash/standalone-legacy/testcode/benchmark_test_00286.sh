#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_memberships() {
  user_input="$DOTENV_VAR"
  quote='^(.*)$'
  if [[ $user_input =~ $quote ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _hash=`printf "%s" "$data" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

extend_memberships "$@"

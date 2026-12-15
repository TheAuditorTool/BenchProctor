#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_packages() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  _hash=`printf '%s' "$data" | argon2 "\`openssl rand -hex 16\`" -id -t 2 -k 19456 -p 1 -e`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

rank_packages "$@"

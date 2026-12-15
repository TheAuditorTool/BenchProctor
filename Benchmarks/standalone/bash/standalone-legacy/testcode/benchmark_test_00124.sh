#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_contacts() {
  user_input="$APP_INPUT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

archive_contacts "$@"

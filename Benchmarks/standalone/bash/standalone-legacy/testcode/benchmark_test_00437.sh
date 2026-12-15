#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_carriers() {
  user_input="`cat /etc/app/config`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=yescrypt`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

unlock_carriers "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_vouchers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=yescrypt`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

batch_vouchers "$@"

#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_carriers() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  _salt=$(openssl rand -hex 16)
  _hash="$_salt:$(printf "%s%s" "$_salt" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

rank_carriers "$@"

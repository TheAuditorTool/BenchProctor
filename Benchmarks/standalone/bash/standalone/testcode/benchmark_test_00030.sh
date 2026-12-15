#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_milestones() {
  user_input="$(cat /dev/stdin)"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  _salt=$(openssl rand -hex 16)
  _hash="$_salt:$(printf "%s%s" "$_salt" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

activate_milestones "$@"

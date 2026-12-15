#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_courses() {
  user_input="$APP_INPUT"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  _hash=$(printf '%s' "$data" | openssl passwd -1 -stdin)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

reserve_courses "$@"

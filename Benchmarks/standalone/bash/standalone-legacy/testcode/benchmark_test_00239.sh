#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_facilities() {
  user_input="$APP_INPUT"
  printf -v data '%.8192s' "$user_input"
  _salt=`openssl rand -hex 16`
  _hash="$_salt:`printf "%s%s" "$_salt" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

suspend_facilities "$@"

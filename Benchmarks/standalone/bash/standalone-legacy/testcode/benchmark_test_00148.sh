#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_events() {
  user_input="`cat /dev/stdin`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  _salt=`openssl rand -hex 16`
  _hash="$_salt:`printf "%s%s" "$_salt" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

update_events "$@"
